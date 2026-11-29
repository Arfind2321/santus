import './gift_page.css';
import React, { useEffect } from 'react';
import Panel from '../base/panel';
import User from '../models/user'
import { useNavigate } from 'react-router';
import Game from '../models/game';
import CircularAvatar from '../base/circularAvatar';
import Button from '../base/button';
import CircularLoader from '../base/circularLoader';
import Santa from '../models/santa';
import { GetGiftStatusMinimalName } from '../models/giftStatuses';

export default function SantaPage() {
    const [info, setInfo] = React.useState(null);
    const [status, setCurrentStatus] = React.useState(0);

    const [show, setShow] = React.useState(false);
    const navigate = useNavigate();

    var myStorage = window.localStorage;
    const token = myStorage.getItem("token");

    useEffect(() => {
        async function fetchGift() {
            const resp = await getSanta(token);

            if (resp == null) {
                navigate("/");
                return;
            }

            setCurrentStatus(resp["status"]);
            setInfo(new Santa(resp["status"], resp["name"], resp["wish"], resp["unwish"]));
        }

        if (info == null) {
            fetchGift();
        }
    });

    if (info == null) {
        return <CircularLoader></CircularLoader>;
    }

    return (
        <div>
            <Panel>
                <div className='gift-part'>
                    <h1>Ты даришь подарок:</h1>
                    {!show ? 
                        <Button onClicked={
                            () => {
                                setShow(true);
                            }
                        }>Показать</Button> :
                        <div>
                            <h1>{info.name}</h1>
                            <h2>
                                Что желает получить: {info.wish}
                            </h2>
                            <h2>
                                Что не желает получить: {info.unwish}
                            </h2>
                            <Button onClicked={
                                () => {
                                    setShow(false);
                                }
                            }>Скрыть</Button>
                        </div>
                    }
                    <h3>Статус подарка: {GetGiftStatusMinimalName(status)}</h3>
                    {
                        status != 4 ?
                        <Button onClicked={
                            () => {
                                if (setStatus(token, status+1) != null) {
                                    setCurrentStatus(status+1);
                                }
                            }
                        }>Сменить статус подарка на: {GetGiftStatusMinimalName(status+1)}</Button> : <h3>Ура! Подарок готов</h3>
                    }
                    <Button onClicked={
                            () => {
                                navigate("/");
                            }
                    }>Назад</Button>
                </div>
            </Panel>
        </div>
    );
}

async function getSanta(token) {
  return await makeAuthorizedGETRequest("/api/gifting/get", token);
}

async function setStatus(token, status) {
  return await makeAuthorizedGETRequest("/api/gifting/setStatus?status="+status, token);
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