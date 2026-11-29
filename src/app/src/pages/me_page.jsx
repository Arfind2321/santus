import { useNavigate } from 'react-router';
import Button from '../base/button';
import Panel from '../base/panel';
import React, { useEffect } from 'react';
import CircularLoader from '../base/circularLoader';
import CircularAvatar from '../base/circularAvatar';
import "./me_page.css";

export default function MePage() {
    const [id, sid] = React.useState('');
    const [name, sn] = React.useState('');
    const [surname, ssn] = React.useState('');
    const [wish, sw] = React.useState('');
    const [unwish, suw] = React.useState('');

    const [loaded, setLoaded] = React.useState(false);

    const navigate = useNavigate();

    var myStorage = window.localStorage;
    const token = myStorage.getItem("token");

    useEffect(() => {
        async function fetchProfile() {
            const resp = await me(token);

            if (resp == null) {
                navigate("/auth");
                myStorage.removeItem("token")
                return;
            }
            
            sid(resp["id"]);
            sn(resp["name"].split(" ")[0]);
            ssn(resp["name"].split(" ")[1]);
            sw(resp["wish"]);
            suw(resp["unwish"]);

            setLoaded(true);
        }

        if (!loaded) {
            fetchProfile();
        }
    });

    if (!loaded) {
        return <CircularLoader></CircularLoader>;
    }

    return (
        <div className="me-page">
        <Panel>
            <div>
                <h1>Изменить аккаунт</h1>
                <h3>Аватар</h3>
                <div className='me-page-avatar'>
                    <CircularAvatar userid={id}></CircularAvatar>
                </div>
                <input type="file" placeholder='Выберите файл'></input>
                <h3>Имя</h3>
                <input placeholder='Имя' onChange={e => sn(e.target.value.replace(" ", "_"))} value={name}></input>
                 <h3>Фамилия</h3>
                <input placeholder='Фамилия' onChange={e => ssn(e.target.value.replace(" ", "_"))} value={surname}></input>
                <h3>Что хотите получить</h3>
                <input placeholder='Что хотите получить ( можно будет изменить )' onChange={e => sw(e.target.value)} value={wish}></input>
                <h3>Что не хотите получить</h3>
                <input placeholder='Что не хотите получить ( можно будет изменить )' onChange={e => suw(e.target.value)} value={unwish}></input>
                <Button onClicked={
                    async () => {
                        var input = document.querySelector('input[type="file"]')

                        if (input.files[0] != null) {
                            const resp = await uploadAvatar(token, input.files[0])

                            if (resp != true) {
                                return;
                            }
                        }

                        const resp = await setMe(token, JSON.stringify({
                            name: name,
                            surName: surname,
                            wish: wish,
                            unwish: unwish
                        }));

                        if (resp != null) {
                            navigate("/");
                        }
                    }
                } >Применить</Button>
            </div>
        </Panel>
        </div>
    );
}


async function me(token) {
  return await makeAuthorizedGETRequest("/api/gifting/getMe", token);
}

async function setMe(token, body) {
  return await makeAuthorizedPOSTRequest("/api/gifting/setMe", token, body);
}

async function uploadAvatar(token, file) {
  try {
    var data = new FormData()
    data.append('uploadedFile', file)

    var resp = await fetch("/api/gifting/uploadAvatar", {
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
        return true;
    }

    return false;
  }
  catch(ex) {
    console.error(ex);
    return false;
  }
}

async function makeAuthorizedPOSTRequest(url, token, body) {
  try {
    var resp = await fetch(url, {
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
    console.error(ex);
    return {};
  }
}

async function makeAuthorizedGETRequest(url, token) {
  try {
    var resp = await fetch(url, {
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
        return await resp.json();
    }

    return {};
  }
  catch(ex) {
    console.error(ex);
    return {};
  }
}