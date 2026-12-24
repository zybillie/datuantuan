export interface MultipartFile {
  fieldName: string;
  filename: string;
  mimeType: string;
  data: Buffer;
}

export interface MultipartParseResult {
  fields: Record<string, string>;
  files: MultipartFile[];
}

function getBoundary(contentType: string): string {
  const match = /boundary=(?:"([^"]+)"|([^;]+))/i.exec(contentType);
  const boundary = (match?.[1] || match?.[2] || '').trim();
  if (!boundary) {
    throw new Error('multipart boundary missing');
  }
  return boundary;
}

function parseDisposition(header: string): { name: string; filename: string } {
  const nameMatch = /name="([^"]*)"/i.exec(header) || /name=([^;]+)/i.exec(header);
  const fileMatch = /filename="([^"]*)"/i.exec(header) || /filename=([^;]+)/i.exec(header);
  return {
    name: (nameMatch?.[1] || '').trim(),
    filename: (fileMatch?.[1] || '').trim(),
  };
}

export function parseMultipart(buffer: Buffer, contentType: string): MultipartParseResult {
  const boundary = getBoundary(contentType);
  const delimiter = Buffer.from(`--${boundary}`);
  const fields: Record<string, string> = {};
  const files: MultipartFile[] = [];

  let start = buffer.indexOf(delimiter);
  if (start < 0) {
    throw new Error('invalid multipart body');
  }

  while (start >= 0) {
    const afterDelimiter = start + delimiter.length;
    if (buffer.slice(afterDelimiter, afterDelimiter + 2).toString() === '--') {
      break;
    }
    let partStart = afterDelimiter;
    if (buffer[partStart] === 13 && buffer[partStart + 1] === 10) partStart += 2;
    const next = buffer.indexOf(delimiter, partStart);
    if (next < 0) break;
    let partEnd = next;
    if (buffer[partEnd - 2] === 13 && buffer[partEnd - 1] === 10) partEnd -= 2;
    const part = buffer.subarray(partStart, partEnd);
    const headerEnd = part.indexOf('\r\n\r\n');
    if (headerEnd < 0) {
      start = next;
      continue;
    }
    const headerText = part.subarray(0, headerEnd).toString('utf8');
    const body = part.subarray(headerEnd + 4);
    const disposition = headerText
      .split('\r\n')
      .find((line) => line.toLowerCase().startsWith('content-disposition:'));
    const typeLine = headerText
      .split('\r\n')
      .find((line) => line.toLowerCase().startsWith('content-type:'));
    const { name, filename } = parseDisposition(disposition || '');
    if (!name) {
      start = next;
      continue;
    }
    if (filename) {
      files.push({
        fieldName: name,
        filename,
        mimeType: (typeLine || '').split(':')[1]?.trim() || 'application/octet-stream',
        data: Buffer.from(body),
      });
    } else {
      fields[name] = body.toString('utf8');
    }
    start = next;
  }

  return { fields, files };
}
