export interface KttFilterOption {
  label: string
  value: string | number
}

export interface KttFilterSpec {
  key: string
  label: string
  type: 'input' | 'select' | 'dateRange' | 'numberRange'
  placeholder?: string
  readonly?: boolean
  required?: boolean
  options?: KttFilterOption[]
}

export interface KttColumnSpec {
  prop: string
  label: string
  type?: 'index' | 'selection'
  width?: number
  minWidth?: number
  fixed?: 'left' | 'right'
  align?: 'left' | 'center' | 'right'
}

export interface KttFormFieldSpec {
  key: string
  label: string
  type: 'input' | 'textarea' | 'select' | 'switch' | 'number' | 'date'
  placeholder?: string
  required?: boolean
  readonly?: boolean
  options?: KttFilterOption[]
  defaultValue?: any
}

export interface KttApiSpec {
  method: string
  path: string
  queryKeys: string[]
  requestBodyKeys: string[]
  status: number
  responseSchema: Record<string, any>
}

export interface KttDialogSpec {
  id: string
  title: string
  trigger?: string
  fields?: KttFormFieldSpec[]
  notes?: string
}

export interface KttPageSpec {
  key: string
  module: string
  subModule: string
  title: string
  route: string
  pageType: 'list' | 'form'
  tabs: string[]
  filters: KttFilterSpec[]
  toolbarButtons: string[]
  tableColumns: KttColumnSpec[]
  rowActions: string[]
  formFields: KttFormFieldSpec[]
  apis: KttApiSpec[]
  dialogs: KttDialogSpec[]
  screenshot: string | null
  meta?: {
    hasQueryReset?: boolean
    rawActionButtons?: string[]
    mainTextPreview?: string
  }
}