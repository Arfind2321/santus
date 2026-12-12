import Game from "../models/game";
import Santa from "../models/santa";
import User from "../models/user";

export var isProd = true;

export var LastException;

export async function InvokeException(params) {
    window.alert("Произошла ошибка запроса :(");
    console.log(params);
    LastException = params;
}

export async function InvokeStringError(params) {
    window.alert("Произошла ошибка запроса: " + params);
}

/**
 * @returns {boolean}
 */
export async function register(name, surname, wish, unwish) {
  return await makeAuthorizedPOSTRequest("/api/me/create", JSON.stringify({
        name: name,
        surName: surname,
        wish: wish,
        unwish: unwish
      }));
}

/**
 * @returns {User}
 */
export async function getMe() {
  return await makeAuthorizedGETRequest("/api/gifting/getMe");
}

/**
 * @returns {Santa}
 */
export async function getSanta() {
  return await makeAuthorizedGETRequest("/api/gifting/get");
}

/**
 * @returns {boolean}
 */
export async function setStatus(status) {
  return await makeAuthorizedGETRequest("/api/gifting/setStatus?status="+status);
}

/**
 * @returns {boolean}
 */
export async function setMe(body) {
  return await makeAuthorizedPOSTRequest("/api/gifting/setMe", body);
}

/**
 * @returns {boolean}
 */
export async function setNote(body) {
  return await makeAuthorizedPOSTRequest("/api/gifting/setNote", body);
}

export async function getGift() {
  return await makeAuthorizedGETRequest("/api/gifting/gift");
}

export async function getGifts() {
  return await makeAuthorizedGETRequest("/api/admin/getGifts");
}


/**
 * @returns {Game}
 */
export async function getGame() {
  return await makeAuthorizedGETRequest("/api/game/get");
}

export async function getUngiftedPlayers() {
  return await makeAuthorizedGETRequest("/api/admin/getAllUngifted");
}

export async function giftByTargetID(id) {
  return await makeAuthorizedGETRequest("/api/admin/giftByTargetID?id="+id);
}

export async function giftByUID(uid) {
  return await makeAuthorizedGETRequest("/api/admin/giftByUID?uid="+uid);
}

export async function removePlayer(id) {
  return await makeAuthorizedGETRequest("/api/game/removePlayer?id="+id);
}

export async function setAdmin(id, isAdmin) {
  return await makeAuthorizedGETRequest("/api/admin/setAdmin?id="+id+"&isadmin="+isAdmin);
}

export async function getToken() {
    var myStorage = window.localStorage;
    return myStorage.getItem("token");
}

/**
 * @returns {boolean}
 */
export async function uploadAvatar(file) {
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
            },
            body: data
        });

        if (resp.status == 200) {
            return await resp.json();
        }

        return {};
    }
    catch(ex) {
        InvokeException(ex);
        console.error(ex);
        return {};
    }
}

export async function makeAuthorizedGETRequest(url) {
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
      }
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
    InvokeException(ex);
    console.error(ex);
    return null;
  }
}

export async function makeAuthorizedPOSTRequest(url, body) {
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
      },
      body: body
    });

    if (resp.status == 200) {
        return await resp.json();
    }

    return {};
  }
  catch(ex) {
    InvokeException(ex);
    console.error(ex);
    return {};
  }
}