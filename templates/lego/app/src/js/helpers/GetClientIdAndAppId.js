import isBrowserClient from "./IsBrowserClient";
import GetClientId from "./GetClientId";

export default function GetClientIdAndAppId() {
  const appId = isBrowserClient();
  const clientId = GetClientId();
  return { appId, clientId };
}
