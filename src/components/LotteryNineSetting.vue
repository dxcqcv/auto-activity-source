<template>
<div>
  <v-list class="pt-0" dense>
    <form id="myForm">
      <v-divider></v-divider>
      <v-subheader>九宫格抽奖模块添加区</v-subheader>
        <v-expansion-panel>
          <v-expansion-panel-content >
            <div slot="header">是否需要联登</div>
            <v-card>
              <v-card-text>
                <v-switch label="是否需要联登" v-model="isOtherapplogin"></v-switch>
              </v-card-text>
            </v-card>
          </v-expansion-panel-content>
          <v-expansion-panel-content >
            <div slot="header">导航栏标题文字</div>
            <v-card>
              <v-card-text>
                <v-text-field
                  label="导航栏标题文字"
                  v-model="pageTitle_title_content"
                  required
                  counter=100
                  maxlength=100
                ></v-text-field>
              </v-card-text>
            </v-card>
          </v-expansion-panel-content>
          <v-expansion-panel-content >
            <div slot="header">主banner图及背景颜色</div>
            <v-card>
              <v-card-text>
                <div v-show="bgImg_img_src">
                  <v-avatar size="180px" tile slot="activator">
                    <img :src="convertImgUrl(bgImg_img_src)" alt="">
                  </v-avatar>
                  <v-chip label outline color="red">
                    <v-icon dark left>arrow_upward</v-icon>
                    预览主banner图
                  </v-chip>
                  <v-divider></v-divider>
                </div>
                <v-btn
                  :loading="loading3"
                  @click.native="loader = 'loading3'"
                  :disabled="loading3"
                  class="blue-grey white--text jbtn-file"
                >
                  上传背景视觉稿
                  <v-icon right dark>cloud_upload</v-icon>
                  <input type="file" v-on:change="fileSelected" ref="fileSelected">
                </v-btn>
                <v-chip color="red" text-color="white">建议图片尺寸为750*1206px</v-chip>

                <sketch-picker v-model="bgColors_section_bgColor" />
              </v-card-text>
            </v-card>
          </v-expansion-panel-content>
          <v-expansion-panel-content >
            <div slot="header">转盘图片</div>
            <v-card>
              <v-card-text>
                <v-switch label="是否需要转盘" v-model="wheelImg_img_specificShow"></v-switch>
                <div v-show="wheelImg_img_specificShow">
                  <div v-show="wheelImg_img_src">
                    <v-avatar size="75px" tile slot="activator">
                      <img :src="convertImgUrl(wheelImg_img_src)" alt="">
                    </v-avatar>
                    <v-chip label outline color="red">
                      <v-icon dark left>arrow_upward</v-icon>
                      预览转盘图
                    </v-chip>
                    <v-divider></v-divider>
                  </div>
                  <v-btn
                    :loading="loading3"
                    @click.native="loader = 'loading3'"
                    :disabled="loading3"
                    class="blue-grey white--text jbtn-file"
                  >
                    上传转盘视觉稿
                    <v-icon right dark>cloud_upload</v-icon>
                    <input type="file" v-on:change="uploadWheel" ref="uploadWheel">
                  </v-btn>
                  <v-chip color="red" text-color="white">建议图片尺寸为75*75px</v-chip>
                </div>
              </v-card-text>
            </v-card>
          </v-expansion-panel-content>
          <v-expansion-panel-content >
            <div slot="header">标题前半段文字和颜色</div>
            <v-card>
              <v-card-text>
                <v-text-field
                  label="标题前半段文字"
                  v-model="titleFirst_span_content"
                  required
                  counter=10
                  maxlength=10
                ></v-text-field>
                <sketch-picker v-model="titleFirst_span_color" />
              </v-card-text>
            </v-card>
          </v-expansion-panel-content>
          <v-expansion-panel-content >
            <div slot="header">标题后半段文字和颜色</div>
            <v-card>
              <v-card-text>
                <v-text-field
                  label="标题后半段文字"
                  v-model="titleSecond_span_content"
                  required
                  counter=10
                  maxlength=10
                ></v-text-field>
                <sketch-picker v-model="titleSecond_span_color" />
              </v-card-text>
            </v-card>
          </v-expansion-panel-content>
          <v-expansion-panel-content >
            <div slot="header">积分抽奖ID和免费抽奖ID</div>
            <v-card>
              <v-card-text>
                <v-switch label="是否需要积分抽奖ID" v-model="isActivityId"></v-switch>
                <v-text-field
                  label="积分抽奖ID"
                  v-model="btnWords_p_dataActivityid"
                  v-show="isActivityId"
                  required
                  counter=20
                  maxlength=20
                ></v-text-field>
                <v-switch label="是否需要免费抽奖ID" v-model="isFreeId"></v-switch>
                <v-text-field
                  label="免费抽奖ID"
                  v-model="btnWords_p_dataFreeactivityid"
                  v-show="isFreeId"
                  required
                  counter=20
                  maxlength=20
                ></v-text-field>
              </v-card-text>
            </v-card>
          </v-expansion-panel-content>
          <v-expansion-panel-content >
            <div slot="header">抽奖按钮</div>
            <v-card>
              <v-card-text>
                <v-text-field
                  label="抽奖按钮文字"
                  v-model="btnWords_p_content"
                  required
                  counter=7
                  maxlength=7
                ></v-text-field>
                <v-text-field
                  label="扣除积分数"
                  v-model.number="btnWords_p_dataIntegral"
                  type="number"
                  required
                  :min='1'
                  maxlength=5
                  :max="2000"
                ></v-text-field>
                <v-chip color="red" text-color="white">扣除积分数只能填纯数字</v-chip>
                <!-- <v-switch label="是否需要App分享" v-model="isShare"></v-switch>
                <v-text-field
                  label="填写场景码"
                  v-model="btnWords_p_dataAppsharecode"
                  v-show="isShare"
                  required
                  counter=500
                  maxlength=500
                ></v-text-field> -->
                <v-switch label="是否需要埋点" v-model="isEvent"></v-switch>
                <v-text-field
                  label="填写埋点关键字"
                  v-model="lotteryBtn_li_dataEvent"
                  v-show="isEvent"
                  required
                  counter=500
                  maxlength=500
                ></v-text-field>
              </v-card-text>
            </v-card>
          </v-expansion-panel-content>
          <v-expansion-panel-content >
            <div slot="header">结果页配置</div>
            <v-card>
              <v-card-text>
                <v-switch label="是否需要跳转链接" v-model="isLink"></v-switch>
                <v-text-field
                  label="结果页按钮文字"
                  v-model="btnWords_p_dataLinkwords"
                  v-show="isLink"
                  required
                  counter=5
                  maxlength=5
                ></v-text-field>
                <v-text-field
                  label="结果页跳转链接"
                  v-model="btnWords_p_dataLink"
                  v-show="isLink"
                  required
                  counter=1000
                  maxlength=1000
                ></v-text-field>
              </v-card-text>
            </v-card>
          </v-expansion-panel-content>
          <v-expansion-panel-content >
            <div slot="header">奖品A配置</div>
            <v-card>
              <v-card-text>
                <div v-show="prizeA_img_src">
                  <v-avatar size="180px" tile slot="activator">
                    <img :src="convertImgUrl(prizeA_img_src)" alt="">
                  </v-avatar>
                  <v-chip label outline color="red">
                    <v-icon dark left>arrow_upward</v-icon>
                    预览奖品A图
                  </v-chip>
                  <v-divider></v-divider>
                </div>
                <v-select
                  label="奖品类型"
                  required
                  v-model="prizeA_img_dataShow"
                  :items="popupWayOptions"
                ></v-select>
                <v-btn
                  :loading="loading3"
                  @click.native="loader = 'loading3'"
                  :disabled="loading3"
                  class="blue-grey white--text jbtn-file"
                >
                  上传奖品A图片
                  <v-icon right dark>cloud_upload</v-icon>
                  <input type="file" v-on:change="uploadPrizeAPic " ref="uploadPrizeAPic">
                </v-btn>
                <v-chip color="red" text-color="white">建议图片尺寸为525*420px</v-chip>
                <v-text-field
                  label="奖品A文字"
                  v-model="prizeAwords_p_content"
                  required
                  counter=5
                  maxlength=5
                ></v-text-field>
                <sketch-picker v-model="prizeAwords_p_color" />
                <v-text-field
                  label="奖品A结果页展示文字"
                  v-model="prizeA_img_dataWords"
                  required
                  counter=12
                  maxlength=12
                ></v-text-field>

                <v-chip color="orange" text-color="white">
                  测试2环境A图片地址：
                  <v-icon right>star</v-icon>
                </v-chip>
                <p class="realUrlWords">{{ convertEnvImgUrl({env:"test2",url:prizeA_img_src}) }}</p>
                <v-chip color="orange" text-color="white">
                  产线环境A图片地址：
                  <v-icon right>star</v-icon>
                </v-chip>
                <p class="realUrlWords">{{ convertEnvImgUrl({env:"pro",url:prizeA_img_src}) }}</p>

                <v-switch label="是否需要特等奖标志" v-model="prizeASpecific_i_specificShow"></v-switch>

                <v-switch :label="`预览：${showResultA ? '结果页' : '首页'}`" v-model="showResultA"></v-switch>

              </v-card-text>
            </v-card>
          </v-expansion-panel-content>
          <v-expansion-panel-content >
            <div slot="header">奖品B配置</div>
            <v-card>
              <v-card-text>
                <div v-show="prizeB_img_src">
                  <v-avatar size="180px" tile slot="activator">
                    <img :src="convertImgUrl(prizeB_img_src)" alt="">
                  </v-avatar>
                  <v-chip label outline color="red">
                    <v-icon dark left>arrow_upward</v-icon>
                    预览奖品B图
                  </v-chip>
                  <v-divider></v-divider>
                </div>
                <v-select
                  label="奖品类型"
                  required
                  v-model="prizeB_img_dataShow"
                  :items="popupWayOptions"
                ></v-select>
                <v-btn
                  :loading="loading3"
                  @click.native="loader = 'loading3'"
                  :disabled="loading3"
                  class="blue-grey white--text jbtn-file"
                >
                  上传奖品B图片
                  <v-icon right dark>cloud_upload</v-icon>
                  <input type="file" v-on:change="uploadPrizeBPic " ref="uploadPrizeBPic">
                </v-btn>
                <v-chip color="red" text-color="white">建议图片尺寸为525*420px</v-chip>
                <v-text-field
                  label="奖品B文字"
                  v-model="prizeBwords_p_content"
                  required
                  counter=5
                  maxlength=5
                ></v-text-field>
                <sketch-picker v-model="prizeBwords_p_color" />
                <v-text-field
                  label="奖品B结果页展示文字"
                  v-model="prizeB_img_dataWords"
                  required
                  counter=12
                  maxlength=12
                ></v-text-field>


                <v-chip color="orange" text-color="white">
                  测试2环境B图片地址：
                  <v-icon right>star</v-icon>
                </v-chip>
                <p class="realUrlWords">{{ convertEnvImgUrl({env:"test2",url:prizeB_img_src}) }}</p>
                <v-chip color="orange" text-color="white">
                  产线环境B图片地址：
                  <v-icon right>star</v-icon>
                </v-chip>
                <p class="realUrlWords">{{ convertEnvImgUrl({env:"pro",url:prizeB_img_src}) }}</p>

                <v-switch label="是否需要特等奖标志" v-model="prizeBSpecific_i_specificShow"></v-switch>

                <v-switch :label="`预览：${showResultB ? '结果页' : '首页'}`" v-model="showResultB"></v-switch>

              </v-card-text>
            </v-card>
          </v-expansion-panel-content>
          <v-expansion-panel-content >
            <div slot="header">奖品C配置</div>
            <v-card>
              <v-card-text>
                <div v-show="prizeC_img_src">
                  <v-avatar size="180px" tile slot="activator">
                    <img :src="convertImgUrl(prizeC_img_src)" alt="">
                  </v-avatar>
                  <v-chip label outline color="red">
                    <v-icon dark left>arrow_upward</v-icon>
                    预览奖品C图
                  </v-chip>
                  <v-divider></v-divider>
                </div>
                <v-select
                  label="奖品类型"
                  required
                  v-model="prizeC_img_dataShow"
                  :items="popupWayOptions"
                ></v-select>
                <v-btn
                  :loading="loading3"
                  @click.native="loader = 'loading3'"
                  :disabled="loading3"
                  class="blue-grey white--text jbtn-file"
                >
                  上传奖品C图片
                  <v-icon right dark>cloud_upload</v-icon>
                  <input type="file" v-on:change="uploadPrizeCPic " ref="uploadPrizeCPic">
                </v-btn>
                <v-chip color="red" text-color="white">建议图片尺寸为525*420px</v-chip>
                <v-text-field
                  label="奖品C文字"
                  v-model="prizeCwords_p_content"
                  required
                  counter=5
                  maxlength=5
                ></v-text-field>
                <sketch-picker v-model="prizeCwords_p_color" />
                <v-text-field
                  label="奖品C结果页展示文字"
                  v-model="prizeC_img_dataWords"
                  required
                  counter=12
                  maxlength=12
                ></v-text-field>


                <v-chip color="orange" text-color="white">
                  测试2环境C图片地址：
                  <v-icon right>star</v-icon>
                </v-chip>
                <p class="realUrlWords">{{ convertEnvImgUrl({env:"test2",url:prizeC_img_src}) }}</p>
                <v-chip color="orange" text-color="white">
                  产线环境C图片地址：
                  <v-icon right>star</v-icon>
                </v-chip>
                <p class="realUrlWords">{{ convertEnvImgUrl({env:"pro",url:prizeC_img_src}) }}</p>

                <v-switch label="是否需要特等奖标志" v-model="prizeCSpecific_i_specificShow"></v-switch>

                <v-switch :label="`预览：${showResultC ? '结果页' : '首页'}`" v-model="showResultC"></v-switch>

              </v-card-text>
            </v-card>
          </v-expansion-panel-content>
          <v-expansion-panel-content >
            <div slot="header">奖品D配置</div>
            <v-card>
              <v-card-text>
                <div v-show="prizeD_img_src">
                  <v-avatar size="180px" tile slot="activator">
                    <img :src="convertImgUrl(prizeD_img_src)" alt="">
                  </v-avatar>
                  <v-chip label outline color="red">
                    <v-icon dark left>arrow_upward</v-icon>
                    预览奖品D图
                  </v-chip>
                  <v-divider></v-divider>
                </div>
                <v-select
                  label="奖品类型"
                  required
                  v-model="prizeD_img_dataShow"
                  :items="popupWayOptions"
                ></v-select>
                <v-btn
                  :loading="loading3"
                  @click.native="loader = 'loading3'"
                  :disabled="loading3"
                  class="blue-grey white--text jbtn-file"
                >
                  上传奖品D图片
                  <v-icon right dark>cloud_upload</v-icon>
                  <input type="file" v-on:change="uploadPrizeDPic " ref="uploadPrizeDPic">
                </v-btn>
                <v-chip color="red" text-color="white">建议图片尺寸为525*420px</v-chip>
                <v-text-field
                  label="奖品D文字"
                  v-model="prizeDwords_p_content"
                  required
                  counter=5
                  maxlength=5
                ></v-text-field>
                <sketch-picker v-model="prizeDwords_p_color" />
                <v-text-field
                  label="奖品D结果页展示文字"
                  v-model="prizeD_img_dataWords"
                  required
                  counter=12
                  maxlength=12
                ></v-text-field>


                <v-chip color="orange" text-color="white">
                  测试2环境D图片地址：
                  <v-icon right>star</v-icon>
                </v-chip>
                <p class="realUrlWords">{{ convertEnvImgUrl({env:"test2",url:prizeD_img_src}) }}</p>
                <v-chip color="orange" text-color="white">
                  产线环境D图片地址：
                  <v-icon right>star</v-icon>
                </v-chip>
                <p class="realUrlWords">{{ convertEnvImgUrl({env:"pro",url:prizeD_img_src}) }}</p>

                <v-switch label="是否需要特等奖标志" v-model="prizeDSpecific_i_specificShow"></v-switch>

                <v-switch :label="`预览：${showResultD ? '结果页' : '首页'}`" v-model="showResultD"></v-switch>

              </v-card-text>
            </v-card>
          </v-expansion-panel-content>
          <v-expansion-panel-content >
            <div slot="header">奖品E配置</div>
            <v-card>
              <v-card-text>
                <div v-show="prizeF_img_src">
                  <v-avatar size="180px" tile slot="activator">
                    <img :src="convertImgUrl(prizeF_img_src)" alt="">
                  </v-avatar>
                  <v-chip label outline color="red">
                    <v-icon dark left>arrow_upward</v-icon>
                    预览奖品E图
                  </v-chip>
                  <v-divider></v-divider>
                </div>
                <v-select
                  label="奖品类型"
                  required
                  v-model="prizeF_img_dataShow"
                  :items="popupWayOptions"
                ></v-select>
                <v-btn
                  :loading="loading3"
                  @click.native="loader = 'loading3'"
                  :disabled="loading3"
                  class="blue-grey white--text jbtn-file"
                >
                  上传奖品E图片
                  <v-icon right dark>cloud_upload</v-icon>
                  <input type="file" v-on:change="uploadPrizeFPic " ref="uploadPrizeFPic">
                </v-btn>
                <v-chip color="red" text-color="white">建议图片尺寸为525*420px</v-chip>
                <v-text-field
                  label="奖品E文字"
                  v-model="prizeFwords_p_content"
                  required
                  counter=5
                  maxlength=5
                ></v-text-field>
                <sketch-picker v-model="prizeFwords_p_color" />
                <v-text-field
                  label="奖品E结果页展示文字"
                  v-model="prizeF_img_dataWords"
                  required
                  counter=12
                  maxlength=12
                ></v-text-field>


                <v-chip color="orange" text-color="white">
                  测试2环境E图片地址：
                  <v-icon right>star</v-icon>
                </v-chip>
                <p class="realUrlWords">{{ convertEnvImgUrl({env:"test2",url:prizeF_img_src}) }}</p>
                <v-chip color="orange" text-color="white">
                  产线环境E图片地址：
                  <v-icon right>star</v-icon>
                </v-chip>
                <p class="realUrlWords">{{ convertEnvImgUrl({env:"pro",url:prizeF_img_src}) }}</p>

                <v-switch label="是否需要特等奖标志" v-model="prizeFSpecific_i_specificShow"></v-switch>

                <v-switch :label="`预览：${showResultF ? '结果页' : '首页'}`" v-model="showResultF"></v-switch>

              </v-card-text>
            </v-card>
          </v-expansion-panel-content>
          <v-expansion-panel-content >
            <div slot="header">奖品F配置</div>
            <v-card>
              <v-card-text>
                <div v-show="prizeJ_img_src">
                  <v-avatar size="180px" tile slot="activator">
                    <img :src="convertImgUrl(prizeJ_img_src)" alt="">
                  </v-avatar>
                  <v-chip label outline color="red">
                    <v-icon dark left>arrow_upward</v-icon>
                    预览奖品F图
                  </v-chip>
                  <v-divider></v-divider>
                </div>
                <v-select
                  label="奖品类型"
                  required
                  v-model="prizeJ_img_dataShow"
                  :items="popupWayOptions"
                ></v-select>
                <v-btn
                  :loading="loading3"
                  @click.native="loader = 'loading3'"
                  :disabled="loading3"
                  class="blue-grey white--text jbtn-file"
                >
                  上传奖品F图片
                  <v-icon right dark>cloud_upload</v-icon>
                  <input type="file" v-on:change="uploadPrizeJPic " ref="uploadPrizeJPic">
                </v-btn>
                <v-chip color="red" text-color="white">建议图片尺寸为525*420px</v-chip>
                <v-text-field
                  label="奖品F文字"
                  v-model="prizeJwords_p_content"
                  required
                  counter=5
                  maxlength=5
                ></v-text-field>
                <sketch-picker v-model="prizeJwords_p_color" />
                <v-text-field
                  label="奖品F结果页展示文字"
                  v-model="prizeJ_img_dataWords"
                  required
                  counter=12
                  maxlength=12
                ></v-text-field>


                <v-chip color="orange" text-color="white">
                  测试2环境F图片地址：
                  <v-icon right>star</v-icon>
                </v-chip>
                <p class="realUrlWords">{{ convertEnvImgUrl({env:"test2",url:prizeJ_img_src}) }}</p>
                <v-chip color="orange" text-color="white">
                  产线环境F图片地址：
                  <v-icon right>star</v-icon>
                </v-chip>
                <p class="realUrlWords">{{ convertEnvImgUrl({env:"pro",url:prizeJ_img_src}) }}</p>

                <v-switch label="是否需要特等奖标志" v-model="prizeJSpecific_i_specificShow"></v-switch>

                <v-switch :label="`预览：${showResultJ ? '结果页' : '首页'}`" v-model="showResultJ"></v-switch>

              </v-card-text>
            </v-card>
          </v-expansion-panel-content>
          <v-expansion-panel-content >
            <div slot="header">奖品G配置</div>
            <v-card>
              <v-card-text>
                <div v-show="prizeI_img_src">
                  <v-avatar size="180px" tile slot="activator">
                    <img :src="convertImgUrl(prizeI_img_src)" alt="">
                  </v-avatar>
                  <v-chip label outline color="red">
                    <v-icon dark left>arrow_upward</v-icon>
                    预览奖品G图
                  </v-chip>
                  <v-divider></v-divider>
                </div>
                <v-select
                  label="奖品类型"
                  required
                  v-model="prizeI_img_dataShow"
                  :items="popupWayOptions"
                ></v-select>
                <v-btn
                  :loading="loading3"
                  @click.native="loader = 'loading3'"
                  :disabled="loading3"
                  class="blue-grey white--text jbtn-file"
                >
                  上传奖品G图片
                  <v-icon right dark>cloud_upload</v-icon>
                  <input type="file" v-on:change="uploadPrizeIPic " ref="uploadPrizeIPic">
                </v-btn>
                <v-chip color="red" text-color="white">建议图片尺寸为525*420px</v-chip>
                <v-text-field
                  label="奖品G文字"
                  v-model="prizeIwords_p_content"
                  required
                  counter=5
                  maxlength=5
                ></v-text-field>
                <sketch-picker v-model="prizeIwords_p_color" />
                <v-text-field
                  label="奖品G结果页展示文字"
                  v-model="prizeI_img_dataWords"
                  required
                  counter=12
                  maxlength=12
                ></v-text-field>


                <v-chip color="orange" text-color="white">
                  测试2环境G图片地址：
                  <v-icon right>star</v-icon>
                </v-chip>
                <p class="realUrlWords">{{ convertEnvImgUrl({env:"test2",url:prizeI_img_src}) }}</p>
                <v-chip color="orange" text-color="white">
                  产线环境G图片地址：
                  <v-icon right>star</v-icon>
                </v-chip>
                <p class="realUrlWords">{{ convertEnvImgUrl({env:"pro",url:prizeI_img_src}) }}</p>

                <v-switch label="是否需要特等奖标志" v-model="prizeISpecific_i_specificShow"></v-switch>

                <v-switch :label="`预览：${showResultI ? '结果页' : '首页'}`" v-model="showResultI"></v-switch>

              </v-card-text>
            </v-card>
          </v-expansion-panel-content>
          <v-expansion-panel-content >
            <div slot="header">奖品H配置</div>
            <v-card>
              <v-card-text>
                <div v-show="prizeH_img_src">
                  <v-avatar size="180px" tile slot="activator">
                    <img :src="convertImgUrl(prizeH_img_src)" alt="">
                  </v-avatar>
                  <v-chip label outline color="red">
                    <v-icon dark left>arrow_upward</v-icon>
                    预览奖品H图
                  </v-chip>
                  <v-divider></v-divider>
                </div>
                <v-select
                  label="奖品类型"
                  required
                  v-model="prizeH_img_dataShow"
                  :items="popupWayOptions"
                ></v-select>
                <v-btn
                  :loading="loading3"
                  @click.native="loader = 'loading3'"
                  :disabled="loading3"
                  class="blue-grey white--text jbtn-file"
                >
                  上传奖品H图片
                  <v-icon right dark>cloud_upload</v-icon>
                  <input type="file" v-on:change="uploadPrizeHPic " ref="uploadPrizeHPic">
                </v-btn>
                <v-chip color="red" text-color="white">建议图片尺寸为525*420px</v-chip>
                <v-text-field
                  label="奖品H文字"
                  v-model="prizeHwords_p_content"
                  required
                  counter=5
                  maxlength=5
                ></v-text-field>
                <sketch-picker v-model="prizeHwords_p_color" />
                <v-text-field
                  label="奖品H结果页展示文字"
                  v-model="prizeH_img_dataWords"
                  required
                  counter=12
                  maxlength=12
                ></v-text-field>

                <v-chip color="orange" text-color="white">
                  测试2环境H图片地址：
                  <v-icon right>star</v-icon>
                </v-chip>
                <p class="realUrlWords">{{ convertEnvImgUrl({env:"test2",url:prizeH_img_src}) }}</p>
                <v-chip color="orange" text-color="white">
                  产线环境H图片地址：
                  <v-icon right>star</v-icon>
                </v-chip>
                <p class="realUrlWords">{{ convertEnvImgUrl({env:"pro",url:prizeH_img_src}) }}</p>


                <v-switch label="是否需要特等奖标志" v-model="prizeHSpecific_i_specificShow"></v-switch>

                <v-switch :label="`预览：${showResultH ? '结果页' : '首页'}`" v-model="showResultH"></v-switch>

              </v-card-text>
            </v-card>
          </v-expansion-panel-content>
          <v-expansion-panel-content >
            <div slot="header">奖品I配置</div>
            <v-card>
              <v-card-text>
                <div v-show="prizeG_img_src">
                  <v-avatar size="180px" tile slot="activator">
                    <img :src="convertImgUrl(prizeG_img_src)" alt="">
                  </v-avatar>
                  <v-chip label outline color="red">
                    <v-icon dark left>arrow_upward</v-icon>
                    预览奖品I图
                  </v-chip>
                  <v-divider></v-divider>
                </div>
                <v-select
                  label="奖品类型"
                  required
                  v-model="prizeG_img_dataShow"
                  :items="popupWayOptions"
                ></v-select>
                <v-btn
                  :loading="loading3"
                  @click.native="loader = 'loading3'"
                  :disabled="loading3"
                  class="blue-grey white--text jbtn-file"
                >
                  上传奖品I图片
                  <v-icon right dark>cloud_upload</v-icon>
                  <input type="file" v-on:change="uploadPrizeGPic " ref="uploadPrizeGPic">
                </v-btn>
                <v-chip color="red" text-color="white">建议图片尺寸为525*420px</v-chip>
                <v-text-field
                  label="奖品I文字"
                  v-model="prizeGwords_p_content"
                  required
                  counter=5
                  maxlength=5
                ></v-text-field>
                <sketch-picker v-model="prizeGwords_p_color" />
                <v-text-field
                  label="奖品I结果页展示文字"
                  v-model="prizeG_img_dataWords"
                  required
                  counter=12
                  maxlength=12
                ></v-text-field>

                <v-chip color="orange" text-color="white">
                  测试2环境I图片地址：
                  <v-icon right>star</v-icon>
                </v-chip>
                <p class="realUrlWords">{{ convertEnvImgUrl({env:"test2",url:prizeG_img_src}) }}</p>
                <v-chip color="orange" text-color="white">
                  产线环境I图片地址：
                  <v-icon right>star</v-icon>
                </v-chip>
                <p class="realUrlWords">{{ convertEnvImgUrl({env:"pro",url:prizeG_img_src}) }}</p>


                <v-switch label="是否需要特等奖标志" v-model="prizeGSpecific_i_specificShow"></v-switch>

                <v-switch :label="`预览：${showResultG ? '结果页' : '首页'}`" v-model="showResultG"></v-switch>

              </v-card-text>
            </v-card>
          </v-expansion-panel-content>
          <v-expansion-panel-content >
            <div slot="header">奖品J配置</div>
            <v-card>
              <v-card-text>
                <div v-show="prizeE_img_src">
                  <v-avatar size="180px" tile slot="activator">
                    <img :src="convertImgUrl(prizeE_img_src)" alt="">
                  </v-avatar>
                  <v-chip label outline color="red">
                    <v-icon dark left>arrow_upward</v-icon>
                    预览奖品J图
                  </v-chip>
                  <v-divider></v-divider>
                </div>
                <v-select
                  label="奖品类型"
                  required
                  v-model="prizeE_img_dataShow"
                  :items="popupWayOptions"
                ></v-select>
                <v-btn
                  :loading="loading3"
                  @click.native="loader = 'loading3'"
                  :disabled="loading3"
                  class="blue-grey white--text jbtn-file"
                >
                  上传奖品J图片
                  <v-icon right dark>cloud_upload</v-icon>
                  <input type="file" v-on:change="uploadPrizeEPic " ref="uploadPrizeEPic">
                </v-btn>
                <v-chip color="red" text-color="white">建议图片尺寸为525*420px</v-chip>
                <v-text-field
                  label="奖品J文字"
                  v-model="prizeEwords_p_content"
                  required
                  counter=5
                  maxlength=5
                ></v-text-field>
                <sketch-picker v-model="prizeEwords_p_color" />
                <v-text-field
                  label="奖品J结果页展示文字"
                  v-model="prizeE_img_dataWords"
                  required
                  counter=12
                  maxlength=12
                ></v-text-field>

                <v-chip color="orange" text-color="white">
                  测试2环境J图片地址：
                  <v-icon right>star</v-icon>
                </v-chip>
                <p class="realUrlWords">{{ convertEnvImgUrl({env:"test2",url:prizeE_img_src}) }}</p>
                <v-chip color="orange" text-color="white">
                  产线环境J图片地址：
                  <v-icon right>star</v-icon>
                </v-chip>
                <p class="realUrlWords">{{ convertEnvImgUrl({env:"pro",url:prizeE_img_src}) }}</p>


                <v-switch label="是否需要特等奖标志" v-model="prizeESpecific_i_specificShow"></v-switch>

                <v-switch :label="`预览：${showResultE ? '结果页' : '首页'}`" v-model="showResultE"></v-switch>

              </v-card-text>
            </v-card>
          </v-expansion-panel-content>
          <v-expansion-panel-content >
            <div slot="header">规则文字</div>
            <v-card>
              <v-card-text>
                <v-text-field
                  label="输入规则文字"
                  v-model="rulesWords_pre_content_isRules"
                  textarea
                  counter=5000
                  maxlength=5000
                  multi-line
                ></v-text-field>
              </v-card-text>
            </v-card>
          </v-expansion-panel-content>
        </v-expansion-panel>
      </form>
  </v-list>
</div>

</template>

<script>
import { Sketch } from 'vue-color'
import {filterPath} from '../helper/filterPath.js'
import { mapGetters, mapActions } from 'vuex'
import uploadFile from '../helper/uploadFile.js'
import checkDataExistent from '../helper/checkDataExistent.js'
import { defaultColors } from '../helper/defaultColors.js'


export default {
  name: 'lotteryNineSetting',
  data () {
    return {
      loader: null,
      loading3: false,
      substituteData: {},
      pageTitle_title_content: 'lottery nine',
      titleFirst_span_content: '1000000',
      titleFirst_span_color: defaultColors,
      titleSecond_span_content: '积分天天送',
      titleSecond_span_color: defaultColors,
      bgColors_section_bgColor: defaultColors,
      rulesWords_pre_content_isRules: '',
      prizeAwords_p_content: '积分',
      prizeBwords_p_content: '积分',
      prizeCwords_p_content: '再抽一次',
      prizeDwords_p_content: '积分',
      prizeEwords_p_content: '谢谢参与',
      prizeFwords_p_content: '积分',
      prizeGwords_p_content: '积分',
      prizeHwords_p_content: '积分',
      prizeIwords_p_content: '谢谢参与',
      prizeJwords_p_content: 'iPhone8',
      prizeAwords_p_color: defaultColors,
      prizeBwords_p_color: defaultColors,
      prizeCwords_p_color: defaultColors,
      prizeDwords_p_color: defaultColors,
      prizeEwords_p_color: defaultColors,
      prizeFwords_p_color: defaultColors,
      prizeGwords_p_color: defaultColors,
      prizeHwords_p_color: defaultColors,
      prizeIwords_p_color: defaultColors,
      prizeJwords_p_color: defaultColors,
      prizeA_img_dataWords: '获得 8 积分',
      prizeB_img_dataWords: '获得 18 积分',
      prizeC_img_dataWords: '再抽一次',
      prizeD_img_dataWords: '获得 18 积分',
      prizeE_img_dataWords: '没抽中，别灰心。送你个么么哒～',
      prizeF_img_dataWords: '获得 8 积分',
      prizeG_img_dataWords: '获得 58 积分',
      prizeH_img_dataWords: '获得 12 积分',
      prizeI_img_dataWords: '没抽中，别灰心。送你个么么哒～',
      prizeJ_img_dataWords: '获得  iPhone8 手机',
      btnWords_p_content: '10积分抽奖',
      btnWords_p_dataIntegral: 10,
      isLink: false,
      isEvent: false,
      // isShare: false,
      isActivityId: false,
      isFreeId: false,
      showResultA: false,
      showResultB: false,
      showResultC: false,
      showResultD: false,
      showResultE: false,
      showResultF: false,
      showResultG: false,
      showResultH: false,
      showResultI: false,
      showResultJ: false,
      wheelImg_img_specificShow: true,
      prizeASpecific_i_specificShow: false,
      prizeBSpecific_i_specificShow: false,
      prizeCSpecific_i_specificShow: false,
      prizeDSpecific_i_specificShow: false,
      prizeESpecific_i_specificShow: false,
      prizeFSpecific_i_specificShow: false,
      prizeGSpecific_i_specificShow: false,
      prizeHSpecific_i_specificShow: false,
      prizeISpecific_i_specificShow: false,
      prizeJSpecific_i_specificShow: false,
      isOtherapplogin:false,
      btnWords_p_dataOtherapplogin: '',
      btnWords_p_dataActivityid: '',
      btnWords_p_dataFreeactivityid: '',
      lotteryBtn_li_dataEvent: '',
      btnWords_p_dataAppsharecode: '',
      btnWords_p_dataLinkwords: '',
      btnWords_p_dataLink: '',
      popupWayOptions: [
        {
          value: 'big',
          text: '普通奖品'
        },
        {
          value: 'toast',
          text: '未中奖'
        },
        {
          value: 'free',
          text: '免费机会'
        },
      ],
      prizeA_img_dataShow: 'big',
      prizeB_img_dataShow: 'big',
      prizeC_img_dataShow: 'free',
      prizeD_img_dataShow: 'big',
      prizeE_img_dataShow: 'toast',
      prizeF_img_dataShow: 'big',
      prizeG_img_dataShow: 'big',
      prizeH_img_dataShow: 'big',
      prizeI_img_dataShow: 'toast',
      prizeJ_img_dataShow: 'big',
      bgImg_img_src: 'img/main_bg.jpg',
      prizeA_img_src: 'img/points_8.png',
      prizeB_img_src: 'img/points_18.png',
      prizeC_img_src: 'img/OnceAgain.png',
      prizeD_img_src: 'img/points_18.png',
      prizeE_img_src: 'img/thanks.png',
      prizeF_img_src: 'img/points_8.png',
      prizeG_img_src: 'img/points_58.png',
      prizeH_img_src: 'img/points_12.png',
      prizeI_img_src: 'img/thanks.png',
      prizeJ_img_src: 'img/iPhone8.png',
      wheelImg_img_src: 'img/mian_title_wheel3.png',
    }
  },
  components: {
    'sketch-picker': Sketch
  },
  async created() {
    const pid = checkDataExistent({data: this.currentPid, storageName: 'currentPid'})
    const DBid = checkDataExistent({data: this.currentDBid, storageName: 'currentDBid'})

    sessionStorage.removeItem('serverMatch')
    sessionStorage.removeItem('serverReplace')
    const serverMatch = `(function({id, type, attr, replaceObj, val, substituteData, key}) {
        if(id === 'onlyPreview') return replaceObj

        switch (type) {
          case 'img':
            if(attr === 'src') {

              replaceObj['<img id="'+id+'".*?>'] ={[attr]: val}
            }
            if(attr === 'specificShow') {
              replaceObj['<img id="'+id+'".*?data-wheelShow=.*?>'] ={[attr]: substituteData[key]}
            }
            if(attr === 'dataWords') {
              replaceObj['<img id="'+id+'".*?data-words=.*?>'] ={[attr]: substituteData[key]}
            }
            if(attr === 'dataShow') {
              replaceObj['<img id="'+id+'".*?data-show=.*?>'] ={[attr]: substituteData[key]}
            }

          break
        case 'body':
          if(attr === 'bgColor') {
            replaceObj['<body id="'+id+'"[\\\\s\\\\S]*?>'] = {[attr]: substituteData[key]}
          }
          break
        case 'title':
          if(attr === 'content') {
            replaceObj['<title id="'+id+'"[\\\\s\\\\S]*?title>'] = {[attr]: substituteData[key]}
          }
          break
        case 'section':
          if(attr === 'bgColor') {
            replaceObj['<section id="'+id+'"[\\\\s\\\\S]*?>'] = {[attr]: substituteData[key]}
          }
          break
        case 'i':
          if(attr === 'specificShow') {
            replaceObj['<i id="'+id+'"[\\\\s\\\\S]*?>'] = {[attr]: substituteData[key]}
          }
          break
        case 'div':
          if(attr === 'bgColor') {
            replaceObj['<div id="'+id+'"[\\\\s\\\\S]*?data-bgcolor=[\\\\s\\\\S]*?div>'] = {[attr]: substituteData[key]}
          }
          // if(attr === 'boxshadowColor') {
          //   replaceObj['<div id="'+id+'"[\\\\s\\\\S]*?data-boxshadowcolor=[\\\\s\\\\S]*?div>'] = {[attr]: substituteData[key]}
          // }
/*          if(attr === 'boxshadowColor') {
            replaceObj['<div id="'+id+'"[\\\\s\\\\S]*?data-boxshadowcolor=[\\\\s\\\\S]*?>'] = {[attr]: substituteData[key]}
          }*/
          if(attr === 'content') {
            replaceObj['<div id="'+id+'"[\\\\s\\\\S]*?div>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'color') {
            replaceObj['<div id="'+id+'"[\\\\s\\\\S]*?data-color=[\\\\s\\\\S]*?div>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'dataEvent') {
            replaceObj['<div id="'+id+'"[\\\\s\\\\S]*?data-event=[\\\\s\\\\S]*?div>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'dataShareTitl') {
              replaceObj['<div id="'+id+'"[\\\\s\\\\S]*?data-shareTitle=[\\\\s\\\\S]*?div>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'dataShareCont') {
              replaceObj['<div id="'+id+'"[\\\\s\\\\S]*?data-shareContent=[\\\\s\\\\S]*?div>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'dataShareUrl') {
              replaceObj['<div id="'+id+'"[\\\\s\\\\S]*?data-shareUrl=[\\\\s\\\\S]*?div>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'dataSharePicUrl') {
              replaceObj['<div id="'+id+'"[\\\\s\\\\S]*?data-sharePicUrl=[\\\\s\\\\S]*?div>'] = {[attr]: val}
          }
          break
        case 'span':
          if(attr === 'content') {
            replaceObj['<span id="'+id+'"[\\\\s\\\\S]*?span>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'color') {
            replaceObj['<span id="'+id+'"[\\\\s\\\\S]*?data-color=[\\\\s\\\\S]*?span>'] = {[attr]: substituteData[key]}
          }
          break
        case 'p':
          if(attr === 'content') {
            replaceObj['<p id="'+id+'"[\\\\s\\\\S]*?p>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'color') {
            replaceObj['<p id="'+id+'"[\\\\s\\\\S]*?data-color=[\\\\s\\\\S]*?p>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'dataLinkwords') {
            replaceObj['<p id="'+id+'"[\\\\s\\\\S]*?data-linkwords=[\\\\s\\\\S]*?p>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'dataLink') {
            replaceObj['<p id="'+id+'"[\\\\s\\\\S]*?data-link=[\\\\s\\\\S]*?p>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'dataAppsharecode') {
            replaceObj['<p id="'+id+'"[\\\\s\\\\S]*?data-appsharecode=[\\\\s\\\\S]*?p>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'dataIntegral') {
            replaceObj['<p id="'+id+'"[\\\\s\\\\S]*?data-integral=[\\\\s\\\\S]*?p>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'dataOtherapplogin') {
            replaceObj['<p id="'+id+'"[\\\\s\\\\S]*?data-otherapplogin=[\\\\s\\\\S]*?p>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'dataActivityid') {
            replaceObj['<p id="'+id+'"[\\\\s\\\\S]*?data-activityid=[\\\\s\\\\S]*?p>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'dataFreeactivityid') {
            replaceObj['<p id="'+id+'"[\\\\s\\\\S]*?data-freeactivityid=[\\\\s\\\\S]*?p>'] = {[attr]: substituteData[key]}
          }
          break
        case 'li':
          // error if li contain p like <li id="'+id+'"[\\\\s\\\\S]*?data-event=[\\\\s\\\\S]*?li>, Important
          if(attr === 'dataEvent') {
            replaceObj['<li id="'+id+'"[\\\\s\\\\S]*?data-event=[\\\\s\\\\S]*?>'] = {[attr]: substituteData[key]}
          }
          break
        case 'pre':
          if(attr === 'content') {
            replaceObj['<pre id="'+id+'"[\\\\s\\\\S]*?pre>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'color') {
            replaceObj['<pre id="'+id+'"[\\\\s\\\\S]*?data-color=[\\\\s\\\\S]*?pre>'] = {[attr]: substituteData[key]}
          }
          break
        }
        return replaceObj
    })`
    const serverReplace = `(function({key, result, rawMatch, idGather,  id}) {
      let matchRegex, replaceStr
      const realVal = idGather[key]
      switch(key) {
        case 'dataSharePicUrl':
          result = handleDataReplace({result, rawMatch, replaceData: 'sharePicUrl', realVal, id})
          break
        case 'dataShareUrl':
          result = handleDataReplace({result, rawMatch, replaceData: 'shareUrl', realVal, id})
          break
        case 'dataShareTitl':
          result = handleDataReplace({result, rawMatch, replaceData: 'shareTitle', realVal, id})
          break
        case 'dataShareCont':
          result = handleDataReplace({result, rawMatch, replaceData: 'shareContent', realVal, id})
          break
        case 'src':
          matchRegex = new RegExp('(id="'+id+'"[\\\\s\\\\S]*?src=")[\\\\s\\\\S]*?"')

          replaceStr = '$1'+idGather[key]+'"'

          result = handleCustomizationReplace({result, rawMatch,matchRegex, replaceStr})

          break
        case 'bgColor':

          result = handleStyleReplace({result, rawMatch, replaceData: 'background-color', realVal, id})
          break
        case 'specificShow':
          result = handleStyleReplace({result, rawMatch, replaceData: 'display', realVal, id})
          break
        case 'color':
          result = handleStyleReplace({result, rawMatch, replaceData: 'color', realVal, id})
          break
  /*      case 'boxshadowColor':
          if(result === null) {
            result = /style="/.test(rawMatch)
              ? rawMatch.replace(/style="(.*?)"/, 'style="$1box-shadow: 0 20px 30px -0.325rem '+idGather[key]+';"')
              : rawMatch.replace(/(id=".*?")/, '$1 style="box-shadow: 0 20px 30px -0.325rem '+idGather[key]+';"')
          }
          result = /style="/.test(result)
            ? result.replace(/style="(.*?)"/, 'style="$1box-shadow: 0 20px 30px -0.325rem '+idGather[key]+';"')
            : result.replace(/(id=".*?")/, '$1 style="box-shadow: 0 20px 30px -0.325rem '+idGather[key]+';"')

          break*/
        case 'content':
          matchRegex = new RegExp('(id="'+id+'"[\\\\s\\\\S]*?>)[\\\\s\\\\S]*?<')

          replaceStr = '$1'+idGather[key]+'<'

          result = handleCustomizationReplace({result, rawMatch,matchRegex, replaceStr})

          break
        case 'dataWords':
          result = handleDataReplace({result, rawMatch, replaceData: 'words', realVal, id})
          break
        case 'dataShow':
          result = handleDataReplace({result, rawMatch, replaceData: 'show', realVal, id})
          break
        case 'dataLinkwords':
          result = handleDataReplace({result, rawMatch, replaceData: 'linkwords', realVal, id})
          break
        case 'dataLink':
          result = handleDataReplace({result, rawMatch, replaceData: 'link', realVal, id})
          break
        case 'dataEvent':
          result = handleDataReplace({result, rawMatch, replaceData: 'event', realVal, id})
          break
        case 'dataAppsharecode':
          result = handleDataReplace({result, rawMatch, replaceData: 'appsharecode', realVal, id})
          break
        case 'dataIntegral':
          result = handleDataReplace({result, rawMatch, replaceData: 'integral', realVal, id})
          break
        case 'dataOtherapplogin':
          result = handleDataReplace({result, rawMatch, replaceData: 'otherapplogin', realVal, id})
          break
        case 'dataActivityid':
          result = handleDataReplace({result, rawMatch, replaceData: 'activityid', realVal, id})
          break
        case 'dataFreeactivityid':
          result = handleDataReplace({result, rawMatch, replaceData: 'freeactivityid', realVal, id})
          break
      }
      return result

    })`
    sessionStorage.setItem('serverMatch', serverMatch)
    sessionStorage.setItem('serverReplace', serverReplace)

    try {
      // Get rules
      const {data:rulesData} = await this.$http.get(`/api/getRules/${DBid}`)
      rulesData.map(({position, value}) => {
        this[position.substr(1)] = value
      })
      // Get attributes
      const {data}= await this.$http.get(`/api/getAttributes/${DBid}`)
      data.map(({position, value})=> {
        // check attr.position and attr.value to set switch btn
        this[position.substr(1)] = value
        switch(position) {
          case '#btnWords_p_dataOtherapplogin':
            if(value !== '') this.isOtherapplogin = true
            break
          case '#btnWords_p_dataActivityid':
            if(value !== '') this.isActivityId = true
            break
          case '#btnWords_p_dataFreeactivityid':
            if(value !== '') this.isFreeId = true
            break
          case '#lotteryBtn_li_dataEvent':
            if(value !== '') this.isEvent = true
            break
          case '#btnWords_p_dataLinkwords':
          case '#btnWords_p_dataLink':
            if(value !== '') this.isLink = true
            break
          case '#wheelImg_img_specificShow':
            if(value === 'block') this.wheelImg_img_specificShow = true
            else this.wheelImg_img_specificShow = false
            break
          case '#wheelImg_img_src':
            if(value) this.wheelImg_img_specificShow = true
            break
        }
      })
    } catch (error) {
      this.addNotification({msg: error,context: 'error'})
    }
  },
  mounted() {
    if(this.isLink === false) {
      this.btnWords_p_dataLink = ''
      this.handleUpdateSubstituteData({key:'#btnWords_p_dataLink', val:this.btnWords_p_dataLink})
      // for preview
      this.handleUpdateSubstituteData({key:'#onlyPreview_p_isLink', val:this.isLink})
    }

    if(this.isEvent === false) {
      this.lotteryBtn_li_dataEvent = ''
      this.handleUpdateSubstituteData({key:'#lotteryBtn_li_dataEvent', val:this.lotteryBtn_li_dataEvent})
    }


    if(this.isFreeId === false) {
      this.btnWords_p_dataFreeactivityid = ''
      this.handleUpdateSubstituteData({key:'#btnWords_p_dataFreeactivityid', val:this.btnWords_p_dataFreeactivityid})
    }
    if(this.isActivityId === false) {
      this.btnWords_p_dataActivityid = ''
      this.handleUpdateSubstituteData({key:'#btnWords_p_dataActivityid', val:this.btnWords_p_dataActivityid})
    }


    if(this.isOtherapplogin === false) {
      this.btnWords_p_dataOtherapplogin = ''
      this.handleUpdateSubstituteData({key:'#btnWords_p_dataOtherapplogin', val:this.btnWords_p_dataOtherapplogin })
    }
  },

  watch: {
    loader () {
      const l = this.loader
      // this['loading3']
      this[l] = !this[l]

      setTimeout(() => (this[l] = false), 3000)

      this.loader = null
    },
    isLink(val) {
      // for preview
      this.handleUpdateSubstituteData({key:'#onlyPreview_p_isLink', val:this.isLink})

      if(val === false) {
        this.btnWords_p_dataLink = ''
        this.handleUpdateSubstituteData({key:'#btnWords_p_dataLink', val:this.btnWords_p_dataLink})
      }
    },
    isEvent(val) {
      if(val === false) {
        this.lotteryBtn_li_dataEvent = ''
        this.handleUpdateSubstituteData({key:'#lotteryBtn_li_dataEvent', val:this.lotteryBtn_li_dataEvent})
      }
    },
    isFreeId(val) {
      if(val === false) {
        this.btnWords_p_dataFreeactivityid = ''
        this.handleUpdateSubstituteData({key:'#btnWords_p_dataFreeactivityid', val:this.btnWords_p_dataFreeactivityid})
      }
    },
    showResultA() {
      let previewA = {
        type: 'A',
        show: this.showResultA
      }
      this.handleUpdateSubstituteData({key:'#onlyPreview_p_preview', val:JSON.stringify(previewA) })
    },
    showResultB() {
      let previewB = {
        type: 'B',
        show: this.showResultB
      }
      this.handleUpdateSubstituteData({key:'#onlyPreview_p_preview', val:JSON.stringify(previewB)})
    },
    showResultC() {
      let previewC = {
        type: 'C',
        show: this.showResultC
      }
      this.handleUpdateSubstituteData({key:'#onlyPreview_p_preview', val:JSON.stringify(previewC)})
    },
    showResultD() {
      let previewD = {
        type: 'D',
        show: this.showResultD
      }
      this.handleUpdateSubstituteData({key:'#onlyPreview_p_preview', val:JSON.stringify(previewD)})
    },
    showResultE() {
      let previewE = {
        type: 'E',
        show: this.showResultE
      }
      this.handleUpdateSubstituteData({key:'#onlyPreview_p_preview', val:JSON.stringify(previewE)})
    },
    showResultF() {
      let previewF = {
        type: 'F',
        show: this.showResultF
      }
      this.handleUpdateSubstituteData({key:'#onlyPreview_p_preview', val:JSON.stringify(previewF)})
    },
    showResultG() {
      let previewG = {
        type: 'G',
        show: this.showResultG
      }
      this.handleUpdateSubstituteData({key:'#onlyPreview_p_preview', val:JSON.stringify(previewG)})
    },
    showResultH() {
      let previewH = {
        type: 'H',
        show: this.showResultH
      }
      this.handleUpdateSubstituteData({key:'#onlyPreview_p_preview', val:JSON.stringify(previewH)})
    },
    showResultI() {
      let previewI = {
        type: 'I',
        show: this.showResultI
      }
      this.handleUpdateSubstituteData({key:'#onlyPreview_p_preview', val:JSON.stringify(previewI)})
    },
    showResultJ() {
      let previewJ = {
        type: 'J',
        show: this.showResultJ
      }
      this.handleUpdateSubstituteData({key:'#onlyPreview_p_preview', val:JSON.stringify(previewJ)})
    },

    isOtherapplogin (val) {
      if(val === false) {
        this.btnWords_p_dataOtherapplogin= ''
        this.handleUpdateSubstituteData({key:'#btnWords_p_dataOtherapplogin', val:this.btnWords_p_dataOtherapplogin})
      } else {
        this.btnWords_p_dataOtherapplogin= 'needOtherAppLogin'
        this.handleUpdateSubstituteData({key:'#btnWords_p_dataOtherapplogin', val:this.btnWords_p_dataOtherapplogin})
      }
    },
    isActivityId(val) {
      if(val === false) {
        this.btnWords_p_dataActivityid = ''
        this.handleUpdateSubstituteData({key:'#btnWords_p_dataActivityid', val:this.btnWords_p_dataActivityid})
      }
    },
    pageTitle_title_content() {
      this.handleUpdateSubstituteData({key:'#pageTitle_title_content', val:this.pageTitle_title_content})
    },
    bgColors_section_bgColor() {
      this.handleUpdateSubstituteData({key:'#bgColors_section_bgColor', val:this.resolveColors(this.bgColors_section_bgColor)})
    },
    titleFirst_span_content() {
      this.handleUpdateSubstituteData({key:'#titleFirst_span_content', val:this.titleFirst_span_content})
    },
    titleFirst_span_color() {
      this.handleUpdateSubstituteData({key:'#titleFirst_span_color', val:this.resolveColors(this.titleFirst_span_color)})
    },
    titleSecond_span_content() {
      this.handleUpdateSubstituteData({key:'#titleSecond_span_content', val:this.titleSecond_span_content})
    },
    titleSecond_span_color() {
      this.handleUpdateSubstituteData({key:'#titleSecond_span_color', val:this.resolveColors(this.titleSecond_span_color)})
    },
    rulesWords_pre_content_isRules() {
      this.handleUpdateSubstituteData({key:'#rulesWords_pre_content_isRules', val:this.rulesWords_pre_content_isRules})
    },
    // 开始按钮内容
    btnWords_p_content() {
      this.handleUpdateSubstituteData({key:'#btnWords_p_content', val:this.btnWords_p_content})
    },
    // 开始按钮data-linkwords
    btnWords_p_dataLinkwords() {
      this.handleUpdateSubstituteData({key:'#btnWords_p_dataLinkwords', val:this.btnWords_p_dataLinkwords})

    },
    // 开始按钮data-link
    btnWords_p_dataLink() {
      this.handleUpdateSubstituteData({key:'#btnWords_p_dataLink', val:this.btnWords_p_dataLink})
    },

    // 埋点
    lotteryBtn_li_dataEvent() {
      this.handleUpdateSubstituteData({key:'#lotteryBtn_li_dataEvent', val:this.lotteryBtn_li_dataEvent})
    },
    // 分享
    btnWords_p_dataAppsharecode() {
      this.handleUpdateSubstituteData({key:'#btnWords_p_dataAppsharecode', val:this.btnWords_p_dataAppsharecode})
    },
    // 设置积分
    btnWords_p_dataIntegral() {
      this.handleUpdateSubstituteData({key:'#btnWords_p_dataIntegral', val:`${this.btnWords_p_dataIntegral}`})
    },
    // 活动ID
    btnWords_p_dataActivityid() {
      this.handleUpdateSubstituteData({key:'#btnWords_p_dataActivityid', val:this.btnWords_p_dataActivityid})
    },
    // 免费活动ID
    btnWords_p_dataFreeactivityid() {
      this.handleUpdateSubstituteData({key:'#btnWords_p_dataFreeactivityid', val:this.btnWords_p_dataFreeactivityid})
    },
    // prizeA
    prizeAwords_p_content() {
      this.handleUpdateSubstituteData({key:'#prizeAwords_p_content', val:this.prizeAwords_p_content})
    },
    prizeBwords_p_content() {
      this.handleUpdateSubstituteData({key:'#prizeBwords_p_content', val:this.prizeBwords_p_content})
    },
    prizeCwords_p_content() {
      this.handleUpdateSubstituteData({key:'#prizeCwords_p_content', val:this.prizeCwords_p_content})
    },
    prizeDwords_p_content() {
      this.handleUpdateSubstituteData({key:'#prizeDwords_p_content', val:this.prizeDwords_p_content})
    },
    prizeEwords_p_content() {
      this.handleUpdateSubstituteData({key:'#prizeEwords_p_content', val:this.prizeEwords_p_content})
    },
    prizeFwords_p_content() {
      this.handleUpdateSubstituteData({key:'#prizeFwords_p_content', val:this.prizeFwords_p_content})
    },
    prizeGwords_p_content() {
      this.handleUpdateSubstituteData({key:'#prizeGwords_p_content', val:this.prizeGwords_p_content})
    },
    prizeHwords_p_content() {
      this.handleUpdateSubstituteData({key:'#prizeHwords_p_content', val:this.prizeHwords_p_content})
    },
    prizeIwords_p_content() {
      this.handleUpdateSubstituteData({key:'#prizeIwords_p_content', val:this.prizeIwords_p_content})
    },
    prizeJwords_p_content() {
      this.handleUpdateSubstituteData({key:'#prizeJwords_p_content', val:this.prizeJwords_p_content})
    },
    prizeAwords_p_color() {
      this.handleUpdateSubstituteData({key:'#prizeAwords_p_color', val:this.resolveColors(this.prizeAwords_p_color)})
    },
    prizeBwords_p_color() {
      this.handleUpdateSubstituteData({key:'#prizeBwords_p_color', val:this.resolveColors(this.prizeBwords_p_color)})
    },
    prizeCwords_p_color() {
      this.handleUpdateSubstituteData({key:'#prizeCwords_p_color', val:this.resolveColors(this.prizeCwords_p_color)})
    },
    prizeDwords_p_color() {
      this.handleUpdateSubstituteData({key:'#prizeDwords_p_color', val:this.resolveColors(this.prizeDwords_p_color)})
    },
    prizeEwords_p_color() {
      this.handleUpdateSubstituteData({key:'#prizeEwords_p_color', val:this.resolveColors(this.prizeEwords_p_color)})
    },
    prizeFwords_p_color() {
      this.handleUpdateSubstituteData({key:'#prizeFwords_p_color', val:this.resolveColors(this.prizeFwords_p_color)})
    },
    prizeGwords_p_color() {
      this.handleUpdateSubstituteData({key:'#prizeGwords_p_color', val:this.resolveColors(this.prizeGwords_p_color)})
    },
    prizeHwords_p_color() {
      this.handleUpdateSubstituteData({key:'#prizeHwords_p_color', val:this.resolveColors(this.prizeHwords_p_color)})
    },
    prizeIwords_p_color() {
      this.handleUpdateSubstituteData({key:'#prizeIwords_p_color', val:this.resolveColors(this.prizeIwords_p_color)})
    },
    prizeJwords_p_color() {
      this.handleUpdateSubstituteData({key:'#prizeJwords_p_color', val:this.resolveColors(this.prizeJwords_p_color)})
    },
    prizeA_img_dataWords() {
      this.handleUpdateSubstituteData({key:'#prizeA_img_dataWords', val:this.prizeA_img_dataWords})
    },
    prizeB_img_dataWords() {
      this.handleUpdateSubstituteData({key:'#prizeB_img_dataWords', val:this.prizeB_img_dataWords})
    },
    prizeC_img_dataWords() {
      this.handleUpdateSubstituteData({key:'#prizeC_img_dataWords', val:this.prizeC_img_dataWords})
    },
    prizeD_img_dataWords() {
      this.handleUpdateSubstituteData({key:'#prizeD_img_dataWords', val:this.prizeD_img_dataWords})
    },
    prizeE_img_dataWords() {
      this.handleUpdateSubstituteData({key:'#prizeE_img_dataWords', val:this.prizeE_img_dataWords})
    },
    prizeF_img_dataWords() {
      this.handleUpdateSubstituteData({key:'#prizeF_img_dataWords', val:this.prizeF_img_dataWords})
    },
    prizeG_img_dataWords() {
      this.handleUpdateSubstituteData({key:'#prizeG_img_dataWords', val:this.prizeG_img_dataWords})
    },
    prizeH_img_dataWords() {
      this.handleUpdateSubstituteData({key:'#prizeH_img_dataWords', val:this.prizeH_img_dataWords})
    },
    prizeI_img_dataWords() {
      this.handleUpdateSubstituteData({key:'#prizeI_img_dataWords', val:this.prizeI_img_dataWords})
    },
    prizeJ_img_dataWords() {
      this.handleUpdateSubstituteData({key:'#prizeJ_img_dataWords', val:this.prizeJ_img_dataWords})
    },
    prizeA_img_dataShow() {
      this.handleUpdateSubstituteData({key:'#prizeA_img_dataShow', val:this.prizeA_img_dataShow})
    },
    prizeB_img_dataShow() {
      this.handleUpdateSubstituteData({key:'#prizeB_img_dataShow', val:this.prizeB_img_dataShow})
    },
    prizeC_img_dataShow() {
      this.handleUpdateSubstituteData({key:'#prizeC_img_dataShow', val:this.prizeC_img_dataShow})
    },
    prizeD_img_dataShow() {
      this.handleUpdateSubstituteData({key:'#prizeD_img_dataShow', val:this.prizeD_img_dataShow})
    },
    prizeE_img_dataShow() {
      this.handleUpdateSubstituteData({key:'#prizeE_img_dataShow', val:this.prizeE_img_dataShow})
    },
    prizeF_img_dataShow() {
      this.handleUpdateSubstituteData({key:'#prizeF_img_dataShow', val:this.prizeF_img_dataShow})
    },
    prizeG_img_dataShow() {
      this.handleUpdateSubstituteData({key:'#prizeG_img_dataShow', val:this.prizeG_img_dataShow})
    },
    prizeH_img_dataShow() {
      this.handleUpdateSubstituteData({key:'#prizeH_img_dataShow', val:this.prizeH_img_dataShow})
    },
    prizeI_img_dataShow() {
      this.handleUpdateSubstituteData({key:'#prizeI_img_dataShow', val:this.prizeI_img_dataShow})
    },
    prizeJ_img_dataShow() {
      this.handleUpdateSubstituteData({key:'#prizeJ_img_dataShow', val:this.prizeJ_img_dataShow})
    },
    wheelImg_img_specificShow(val) {
      this.showOrNot({val, key:'#wheelImg_img_specificShow'})
    } ,
    prizeASpecific_i_specificShow(val) {
      this.showOrNot({val, key:'#prizeASpecific_i_specificShow'})
    },
    prizeBSpecific_i_specificShow(val) {
      this.showOrNot({val, key:'#prizeBSpecific_i_specificShow'})
    },
    prizeCSpecific_i_specificShow(val) {
      this.showOrNot({val, key:'#prizeCSpecific_i_specificShow'})
    },
    prizeDSpecific_i_specificShow(val) {
      this.showOrNot({val, key:'#prizeDSpecific_i_specificShow'})
    },
    prizeESpecific_i_specificShow(val) {
      this.showOrNot({val, key:'#prizeESpecific_i_specificShow'})
    },
    prizeFSpecific_i_specificShow(val) {
      this.showOrNot({val, key:'#prizeFSpecific_i_specificShow'})
    },
    prizeGSpecific_i_specificShow(val) {
      this.showOrNot({val, key:'#prizeGSpecific_i_specificShow'})
    },
    prizeHSpecific_i_specificShow(val) {
      this.showOrNot({val, key:'#prizeHSpecific_i_specificShow'})
    },
    prizeISpecific_i_specificShow(val) {
      this.showOrNot({val, key:'#prizeISpecific_i_specificShow'})
    },
    prizeJSpecific_i_specificShow(val) {
      this.showOrNot({val, key:'#prizeJSpecific_i_specificShow'})
    },
  },
  computed: {
    ...mapGetters([
      'currentPid',
      'currentDBid',
    ]),

  } ,
  beforeDestroy() {
    // clear substituteData
    this.updateSubstituteData({substituteData:{}})
    console.log("before destory pureOTP")
    console.log(this.substituteData)
  },
  methods: {
    ...mapActions([
      'addNotification',
      'updateSubstituteData'
    ]),
    convertUploadPath(path) {
      return [...path.split('/').filter((a,i,r) => i > r.length-3)].join('/')
    },
    showOrNot({val, key}) {
      let showIcon
      if(val) {
        showIcon = 'block'
      } else {
        showIcon = 'none'
      }
      this.handleUpdateSubstituteData({key, val:showIcon})
    },
    getCurrentPid() {
      let id = this.currentPid
        ? this.currentPid
        : sessionStorage.getItem('currentPid')
      return id
    },
    convertEnvImgUrl({env, url} ) {
      const id = this.getCurrentPid()
      switch(env) {
        case 'test2':
          return `https://test2-d.stg.1qianbao.com/activity/h5/lotteryNine-${id}/${url}`
        case 'pro':
          return `https://d.1qianbao.com/activity/h5/lotteryNine-${id}/${url}`
      }
    },
    convertImgUrl(url) {
      const id = this.getCurrentPid()
      return `/static/projects/lotteryNine-home/list/lotteryNine-${id}/app/dist/${url}`
    },
    handleUpdateSubstituteData({key, val}) {
      this.substituteData[key] = val
      this.updateSubstituteData({substituteData:this.substituteData})
    },
    async fileSelected (e) {
      const previewUrl = await uploadFile({DBid:this.currentDBid,event:e,context:this,url:'/api/UploadImg',imgId:'#bgImg_img_src', filterPath})
      this.bgImg_img_src = this.convertUploadPath(previewUrl)
      this.$refs.fileSelected.value = null
    },
    async uploadWheel (e) {
      const previewUrl = await uploadFile({DBid:this.currentDBid,event:e,context:this,url:'/api/UploadImg',imgId:'#wheelImg_img_src', filterPath})
      this.wheelImg_img_src = this.convertUploadPath(previewUrl)
      this.$refs.uploadWheel.value = null
    },
    resolveColors(colors) {
      if(this.$_.isString(colors)) {
        return colors
      } else {
        const {rgba:{a,b,g,r}} = colors
        return `rgba(${r},${g},${b},${a})`
      }
    },
    async uploadPrizeAPic (e) {
      const previewUrl = await uploadFile({DBid:this.currentDBid,event:e,context:this,url:'/api/UploadImg',imgId:'#prizeA_img_src', filterPath})
      this.prizeA_img_src = this.convertUploadPath(previewUrl)
      this.$refs.uploadPrizeAPic.value = null
    },
    async uploadPrizeBPic (e) {
      const previewUrl = await uploadFile({DBid:this.currentDBid,event:e,context:this,url:'/api/UploadImg',imgId:'#prizeB_img_src', filterPath})

      this.prizeB_img_src = this.convertUploadPath(previewUrl)
      this.$refs.uploadPrizeBPic.value = null
    },
    async uploadPrizeCPic (e) {
      const previewUrl = await uploadFile({DBid:this.currentDBid,event:e,context:this,url:'/api/UploadImg',imgId:'#prizeC_img_src', filterPath})

      this.prizeC_img_src = this.convertUploadPath(previewUrl)
      this.$refs.uploadPrizeCPic.value = null
    },
    async uploadPrizeDPic (e) {
      const previewUrl = await uploadFile({DBid:this.currentDBid,event:e,context:this,url:'/api/UploadImg',imgId:'#prizeD_img_src', filterPath})

      this.prizeD_img_src = this.convertUploadPath(previewUrl)
      this.$refs.uploadPrizeDPic.value = null
    },
    async uploadPrizeEPic (e) {
      const previewUrl = await uploadFile({DBid:this.currentDBid,event:e,context:this,url:'/api/UploadImg',imgId:'#prizeE_img_src', filterPath})

      this.prizeE_img_src = this.convertUploadPath(previewUrl)
      this.$refs.uploadPrizeEPic.value = null
    },
    async uploadPrizeFPic (e) {
      const previewUrl = await uploadFile({DBid:this.currentDBid,event:e,context:this,url:'/api/UploadImg',imgId:'#prizeF_img_src', filterPath})

      this.prizeF_img_src = this.convertUploadPath(previewUrl)
      this.$refs.uploadPrizeFPic.value = null
    },
    async uploadPrizeGPic (e) {
      const previewUrl = await uploadFile({DBid:this.currentDBid,event:e,context:this,url:'/api/UploadImg',imgId:'#prizeG_img_src', filterPath})

      this.prizeG_img_src = this.convertUploadPath(previewUrl)
      this.$refs.uploadPrizeGPic.value = null
    },
    async uploadPrizeHPic (e) {
      const previewUrl = await uploadFile({DBid:this.currentDBid,event:e,context:this,url:'/api/UploadImg',imgId:'#prizeH_img_src', filterPath})

      this.prizeH_img_src = this.convertUploadPath(previewUrl)
      this.$refs.uploadPrizeHPic.value = null
    },
    async uploadPrizeIPic (e) {
      const previewUrl = await uploadFile({DBid:this.currentDBid,event:e,context:this,url:'/api/UploadImg',imgId:'#prizeI_img_src', filterPath})

      this.prizeI_img_src = this.convertUploadPath(previewUrl)
      this.$refs.uploadPrizeIPic.value = null
    },
    async uploadPrizeJPic (e) {
      const previewUrl = await uploadFile({DBid:this.currentDBid,event:e,context:this,url:'/api/UploadImg',imgId:'#prizeJ_img_src', filterPath})

      this.prizeJ_img_src = this.convertUploadPath(previewUrl)
      this.$refs.uploadPrizeJPic.value = null
    },
  }
}
</script>

<style  lang="stylus">

.realUrlWords
  word-break: break-word;

</style>
