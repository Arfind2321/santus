import type Game from "../models/game";
import type Santa from "../models/santa";
import type User from "../models/user";

export var isProd = false;

export async function InvokeStringError(params: string) {
    window.alert("Произошла ошибка запроса: " + params);
}

/**
 * @returns {boolean}
 */
export async function register(name: string, surname: string, wish: string, unwish: string) {
  return await makeAuthorizedPOSTRequest("/api/me/create", JSON.stringify({
        name: name,
        surName: surname,
        wish: wish,
        unwish: unwish
      }));
}

export async function getMe() : Promise<User> {
  return await makeAuthorizedGETRequest("/api/gifting/getMe");
}

export async function getSanta() : Promise<Santa> {
  return await makeAuthorizedGETRequest("/api/gifting/get");
}

export async function setStatus(status: number) : Promise<boolean> {
  return await makeAuthorizedGETRequest("/api/gifting/setStatus?status="+status);
}

export async function setMe(body: any) : Promise<boolean> {
  return await makeAuthorizedPOSTRequest("/api/gifting/setMe", body);
}

export async function setNote(body: any) : Promise<boolean> {
  return await makeAuthorizedPOSTRequest("/api/gifting/setNote", body);
}

export async function getGift() {
  return await makeAuthorizedGETRequest("/api/gifting/gift");
}

export async function getGifts() {
  return await makeAuthorizedGETRequest("/api/admin/getGifts");
}

export async function getGame() : Promise<Game> {
  return await makeAuthorizedGETRequest("/api/game/get");
}

export async function getUngiftedPlayers() {
  return await makeAuthorizedGETRequest("/api/admin/getAllUngifted");
}

export async function giftByTargetID(id: string) {
  return await makeAuthorizedGETRequest("/api/admin/giftByTargetID?id="+id);
}

export async function giftByUID(uid: string) {
  return await makeAuthorizedGETRequest("/api/admin/giftByUID?uid="+uid);
}

export async function getUIDByGifterId(id: string) {
  return await makeAuthorizedGETRequest("/api/admin/getUIDByGifterId?id="+id);
}

export async function removePlayer(id: string) {
  return await makeAuthorizedGETRequest("/api/game/removePlayer?id="+id);
}

export async function setAdmin(id: string, isAdmin: boolean) {
  return await makeAuthorizedGETRequest("/api/admin/setAdmin?id="+id+"&isadmin="+isAdmin);
}

export async function getToken() {
    var myStorage = window.localStorage;
    return myStorage.getItem("token");
}

/**
 * @returns {boolean}
 */
export async function uploadAvatar(file: any) {
    try {
        var data = new FormData()
        data.append('uploadedFile', file)
        var token = await getToken();
        var resp = await fetch(!isProd ? "http://localhost/api/gifting/uploadAvatar" : "/api/gifting/uploadAvatar", {
            method: "POST",
            //mode: "no-cors",
            cache: "no-cache",
            credentials: "same-origin",
            headers: {
                "Authorization": token
            } as Record<string, string>,
            body: data
        });

        if (resp.status == 200) {
            return await resp.json();
        }

        return {};
    }
    catch(ex) {
        console.error(ex);
        return {};
    }
}

export async function makeAuthorizedGETRequest(url: string) {
  try {
    var token = await getToken();
    var resp = await fetch(!isProd ? "http://localhost"+url : url, {
      method: "GET",
      //mode: "no-cors",
      cache: "no-cache",
      credentials: "same-origin",
      headers: {
        "Authorization": token,
        "Content-Type": "application/json",
      } as Record<string, string>
    });

    if (resp.status == 200) {
        try {
            return await resp.json();
        }
        catch {

        }
        return true;
    }

    return null;
  }
  catch(ex) {
    console.error(ex);
    return null;
  }
}

export async function makeAuthorizedPOSTRequest(url: string, body: any) {
  try {
    var token = await getToken();
    var resp = await fetch(!isProd ? "http://localhost"+url : url, {
      method: "POST",
      //mode: "no-cors",
      cache: "no-cache",
      credentials: "same-origin",
      headers: {
        "Authorization": token,
        "Content-Type": "application/json",
      } as Record<string, string>,
      body: body
    });

    if (resp.status == 200) {
        return await resp.json();
    }

    return {};
  }
  catch(ex) {
    console.error(ex);
    return {};
  }
}