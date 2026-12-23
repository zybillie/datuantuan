<template>
    <view>
        <block v-if="skeletonStyle === 1">
            <v :class="'bd2 ' + (groupHeadBackgroundNewVersion ? 's3' : '')"></v>
            <v class="bd3">
                <v class="bd5">
                    <v class="bd6">
                        <v class="bd7">
                            <v class="bd8">
                                <v class="bd9"></v>
                                <v class="bd_">
                                    <v class="alw bd4"></v>
                                    <v class="bd- bd4"></v>
                                </v>
                            </v>
                            <v class="bea">
                                <v class="btn"></v>
                                <v class="btn beb"></v>
                            </v>
                        </v>
                        <v class="gi">
                            <v class="a02 bd4" v-for="(item, index) in [1, 1, 1, 1]" :key="index"></v>
                        </v>
                        <v class="bec">
                            <v class="bed bd4" v-for="(item, index) in [1, 1]" :key="index"></v>
                        </v>
                    </v>
                </v>
                <v class="bee">
                    <v class="ek">
                        <v class="bd4"></v>
                        <v class="bef bd4"></v>
                    </v>
                    <v class="beg"></v>
                    <v class="beh bd4"></v>
                    <v class="bei"></v>
                </v>
            </v>
        </block>
        <block v-else-if="skeletonStyle === 2">
            <v class="bek">
                <v class="bel">
                    <v class="alu">
                        <v class="bem">
                            <v class="bd9 bej"></v>
                            <v class="alw bej"></v>
                        </v>
                        <v class="ben">
                            <v class="btn"></v>
                            <v class="btn beb"></v>
                        </v>
                    </v>
                    <v class="ah-">
                        <v class="beo bej"></v>
                        <v class="bep">
                            <v class="beq bej" v-for="(item, index) in [1, 1, 1, 1]" :key="index"></v>
                        </v>
                    </v>
                </v>
            </v>
            <v class="bes">
                <v class="bet ber"></v>
                <v class="beu ber"></v>
                <v class="bev"></v>
                <v class="bew ber"></v>
                <v class="bei"></v>
            </v>
        </block>
    </view>
</template>

<style></style>
