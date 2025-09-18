<template>
<v-app toolbar class="edit-code">
    <v-navigation-drawer clipped persistent v-model="drawer" hide-overlay>
       <v-tree :data='treeData' @node-click="getCodeByPath"/>
    </v-navigation-drawer>

    <v-toolbar fixed class="indigo darken-4 top-nav" dark>
        <v-toolbar-side-icon @click.stop="drawer = !drawer"></v-toolbar-side-icon>
        <v-toolbar-title>代码</v-toolbar-title>
        <v-spacer></v-spacer>
        <v-btn primary dark @click="saveCode">保存</v-btn>
        <v-btn primary dark @click="previewProject">预览</v-btn>
        <v-btn primary dark @click="buildCode">构建</v-btn>
        <v-btn primary dark @click="downloadProject">下载</v-btn>
        <v-btn primary dark @click="goHome">返回首页</v-btn>
        <v-btn primary dark @click="logOut">退出</v-btn>
    </v-toolbar>

    <main>
        <v-container fluid>
            <codemirror v-model="code" :options="cmOptions"></codemirror>

            <v-layout row justify-center>
                <v-dialog v-model="dialog" width="80%" persistent>
                    <v-card>
                        <v-card-title>
                            <span class="headline">Build Result</span>
                        </v-card-title>
                        <pre class="build-rs" v-html="dialogContent"></pre>
                        <v-card-actions>
                            <v-btn class="green--text darken-1" flat="flat" @click.native="dialog = false">确 定</v-btn>
                        </v-card-actions>
                    </v-card>
                </v-dialog>
                <v-dialog v-model="loading" persistent>
                    <loading/>
                </v-dialog>
                <v-dialog width="467px" v-model="preview">
                    <preview v-if="preview"/>
                </v-dialog>
            </v-layout>
        </v-container>
    </main>
</v-app>
</template>

<script>
import { codemirror } from 'vue-codemirror'
import 'codemirror/lib/codemirror.css'
// language js
import 'codemirror/mode/javascript/javascript.js'
// theme css
import 'codemirror/theme/base16-dark.css'
import { mapGetters, mapActions } from 'vuex';
import getFileCacheObj from '../helper/fileCache'
import Loading from './Loading'
import Preview from './Preview'

export default {
    components: {
        codemirror,
        Loading,
        Preview
    },
    data() {
        return {
            mini: false,
            drawer: true,
            loading: false,
            dialog: false,
            preview: false,
            dialogContent: '',
            treeData: [],
            curPath: '',
            preCode: '',
            code: '',
            cmOptions: {
                // codemirror options
                tabSize: 4,
                mode: 'text/javascript',
                theme: 'base16-dark',
                lineNumbers: true,
                line: true,
                // more codemirror options, 更多 codemirror 的高级配置...
            }
        }
    },
    computed: {
        ...mapGetters([
            'loginStatus',
            'currentPid',
            'currentType'
        ])
    },
    created() {
        if(!this.loginStatus) {
            alert("未登录")
            this.$router.push('/detail')
            return;
        }
        if(this.currentType === null || this.currentPid === null) {
            alert("id 或 type 不能为空！")
            this.$router.push('/detail')
            return;
        }
        let typeName = {0: "lotteryNine-", 1: "register-", 2: "getPrize-", 66: "demos-"},
            dir = './static/projects/',
            path = dir + typeName[this.currentType] + (this.currentPid) + '/app/src/index.html';

        let req = {
            id: this.currentPid,
            type: this.currentType,
            token: sessionStorage.getItem('login-token')
        };
        this.$http.post('/auth/fileNode', req).then((res) => {
            switch(res.data.code){
                case 1000:
                    this.treeData = res.data.node;
                    break;
                case 1001: //未登录
                case 1002: //参数错误
                    alert(res.data.msg)
                    this.$router.push('/detail')
                    break;
            }
        }).catch(((err) => {
            alert("Server 500: 获取文件目录失败！");
        }));

        this.getCodeByPath({path});
        this.preCode = this.code;
    },
    mounted() {
        window.onbeforeunload = null;
    },
    methods: {
        ...mapActions([
            'logout'
        ]),
        logOut() {
            this.logout();
            this.$router.push('/');
        },
        async saveCode() {
            if(this.preCode !== this.code) {
                getFileCacheObj().saveFileContent({path: this.curPath, content: this.code});
            }

            try{
                let res = await getFileCacheObj().postFileContent();
                getFileCacheObj().clearCache()
                alert(res.msg);
                // console.log(1);
            } catch(err) {
                alert("Server 500:文件保存失败！");
            }
        },
        buildCode() {
            getFileCacheObj().clearCache()
            setTimeout(() => {
                this.loading = true;
            }, 0);

            this.$http.post('/auth/build', {
                id: this.currentPid,
                type: this.currentType,
                token: sessionStorage.getItem('login-token')
            }).then((res) => {
                this.loading = false;
                switch(res.data.code) {
                    case 1000: //build suc
                    case 1003: //build err
                        this.dialog = true;
                        this.dialogContent = res.data.msg;
                        break;
                    case 1001: //未登录
                    case 1002: //参数错误
                        alert(res.data.msg);
                        this.$router.push('detail')
                        break;
                }
            }).catch((res) => {
                alert("Server 500: build失败！")
            });
        },
        getCodeByPath({path}) {
            if(this.curPath == path) {
                return;
            }

            let pathArr = path.split('/');
            if(pathArr[pathArr.length-1].indexOf('.') !== -1) {
                if(this.preCode !== this.code) {
                    getFileCacheObj().saveFileContent({path: this.curPath, content: this.code});
                }
                getFileCacheObj().readFile({
                    path: path,
                    token: sessionStorage.getItem('login-token')
                }).then((res) => {
                    this.code = this.preCode = res;
                }).catch((err) => {
                    this.$router.push('detail')
                });
            }
            this.curPath = path;
        },
        downloadProject() {
            getFileCacheObj().clearCache()
            setTimeout(() => {
                this.loading = true;
            }, 0);
            this.$http.post('/auth/download', {
                    id: this.currentPid,
                    type: this.currentType,
                    token: sessionStorage.getItem('login-token')
                }
            ).then((res) => {
                this.loading = false;
                switch(res.data.code) {
                    case 1000:
                        window.location.assign(res.data.zipPath);
                        break;
                    case 1002:
                        alert(res.data.msg);
                        break;
                    case 1003:
                        console.log(res.data.msg);
                        alert('build error, look the err in console')
                        break;
                }
            }).catch((res) => {
                alert("Server 500: 下载文件失败！")
            });
        },
        async previewProject() {
            setTimeout(() => {
                this.loading = true;
            }, 0);

            if(this.preCode !== this.code) {
                getFileCacheObj().saveFileContent({path: this.curPath, content: this.code});
            }

            try{
                let res = await getFileCacheObj().postFileContent();

                 this.$http.post('/auth/build', {
                    id: this.currentPid,
                    type: this.currentType,
                    token: sessionStorage.getItem('login-token')
                }).then((res) => {
                    this.loading = false;
                    switch(res.data.code) {
                        case 1000: //build suc
                            this.preview = true;
                            break;
                        case 1003: //build err
                            this.dialog = true;
                            this.dialogContent = res.data.msg;
                            break;
                        case 1001: //未登录
                        case 1002: //参数错误
                            alert(res.data.msg);
                            this.$router.push('detail')
                            break;
                    }
                }).catch((res) => {
                    alert("Server 500: 预览失败！")
                });
            } catch(err) {
                alert("Server 500:文件保存失败！");
            }
           
        },
        goHome() {
            this.$router.push('/')
        }
    }
}
</script>

<style lang="stylus">
#app .edit-code
    text-align: left

#app .top-nav
    z-index: 10

#app .CodeMirror
    min-height: calc(100vh - 96px)

#app .build-rs
    padding: 16px
    width: 100%
#apple-preview
    padding-top: 80px
#app #apple-preview iframe
    display: block
    margin: 0 auto
</style>