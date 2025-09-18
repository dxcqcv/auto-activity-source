import env from "./CheckENV";
import AddGray from "./AddGray";
// export default function handleLinks({ outsideTag, link, name = "" }) {
export default function handleLinks({ link, url }) {
  const testCB = () => {
    if (link) link.url = AddGray(link.url);

    if (!/^http/.test(url) || !window.YiQianBao) {
      location.href = AddGray(url);
    } else {
      const cmsLink = link
        ? link
        : {
            url: AddGray(url),
            type: "config-link",
            // 内部登陆态
            tokenType: 1,
            isNativeNav: "true"
          };
      window.YiQianBao.UniversalJSFunction("openCMSForWardUrl", cmsLink);
    }
  };
  const proCB = () => {
    testCB();
  };
  const mockCB = () => {
    testCB();
  };
  env({ testCB, proCB, mockCB });
}
