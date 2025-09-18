import isBrowserClient from "./IsBrowserClient";
import GetClientId from "./GetClientId";
import getAppInfo from "./GetAppInfo";
import Axios from "./SetAxios";

import Domain from "./SwitchDomain";

export default async function GetFinancialProductList(
  key,
  context,
  bannerType
) {
  return new Promise(async (res, rej) => {
    try {
      const appId = isBrowserClient();
      const clientId = GetClientId();
      const opCommonQueryBannerParameter = {
        // key: "1115",
        key,
        appVersion: `${getAppInfo().system}_${getAppInfo().version}`,
        clientId,
        appId
      };

      let {
        status: opCommonQueryBannerStatus,
        data: {
          resultCode: opCommonQueryBannerResultCode,
          resultMsg: opCommonQueryBannerResultMsg,
          banners: opCommonQueryBannerBanners = {}
        }
      } = await Axios.post(
        `${Domain.MTPURLmobile}/mtp-web/h5/op_common_query_banner.json`,
        opCommonQueryBannerParameter
      );

      // alert("check opCommonQueryBannerResultCode")
      // alert(JSON.stringify(opCommonQueryBannerResultCode) )
      // alert(JSON.stringify(opCommonQueryBannerBanners ) )

      // console.log("check opCommonQueryBannerResultCode")
      // console.log(opCommonQueryBannerResultCode)
      // console.log(opCommonQueryBannerBanners)

      if (
        opCommonQueryBannerResultCode !== "1000" ||
        opCommonQueryBannerBanners == null
      ) {
        context.props.addToast(opCommonQueryBannerResultMsg);
        rej([]);
        return;
      }

      opCommonQueryBannerBanners = opCommonQueryBannerBanners.filter(
        banner => banner.type == bannerType
      );

      // console.log("check opCommonQueryBannerResultCode")
      // console.log(opCommonQueryBannerBanners )

      const [
        { activityId: shelfId } = { activityId: "123456" }
      ] = opCommonQueryBannerBanners;

      //
      // console.log('check shelfId')
      // console.log(shelfId)

      const opQueryFinancialProductListParameter = {
        pageNum: 1,
        pageSize: 9,
        shelfId,
        clientId,
        appId,
        fromH5: true
      };

      const {
        status: opQueryFinancialProductListStatus,
        data: {
          resultCode: opQueryFinancialProductListResultCode,
          resultMsg: opQueryFinancialProductListResultMsg,
          productList: opQueryFinancialProductListProductList
        }
      } = await Axios.post(
        `${Domain.MTPURLmobile}/mtp-web/h5/op_query_financial_product_list.json`,
        opQueryFinancialProductListParameter
      );

      // alert("check opQueryFinancialProductListProductList")

      // alert(JSON.stringify(opQueryFinancialProductListResultCode) )
      // alert(JSON.stringify(opQueryFinancialProductListProductList) )

      if (
        opQueryFinancialProductListResultCode !== "1000" ||
        opQueryFinancialProductListProductList == null
      ) {
        context.props.addToast(opQueryFinancialProductListResultMsg);
        rej([]);
        return;
      }

      // console.log('check product list')
      // console.log(opQueryFinancialProductListProductList)

      // return opQueryFinancialProductListProductList
      res(opQueryFinancialProductListProductList);
    } catch (error) {
      context.props.addToast(error);
    }
  });
}
