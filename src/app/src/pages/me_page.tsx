import { useNavigate } from 'react-router';
import Button from '../base/button';
import Panel from '../base/panel';
import React, { useEffect } from 'react';
import CircularLoader from '../base/circularLoader';
import CircularAvatar from '../base/circularAvatar';
import "./me_page.css";
import { getMe, InvokeStringError, setMe, uploadAvatar } from '../api/serverApi';

export default function MePage() {
    const [id, sid] = React.useState('');
    const [name, sn] = React.useState('');
    const [surname, ssn] = React.useState('');
    const [wish, sw] = React.useState('');
    const [unwish, suw] = React.useState('');

    const [loaded, setLoaded] = React.useState(false);

    var myStorage = window.localStorage;

    const navigate = useNavigate();

    useEffect(() => {
        async function fetchProfile() {
            const resp = await getMe();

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

        fetchProfile();
    }, []);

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
                <input placeholder='Имя' onChange={e => sn(e.target.value.trim().replace(" ", "_"))} value={name}></input>
                 <h3>Фамилия</h3>
                <input placeholder='Фамилия' onChange={e => ssn(e.target.value.trim().replace(" ", "_"))} value={surname}></input>
                <h3>Что хотите получить</h3>
                <input placeholder='Что хотите получить ( можно будет изменить )' onChange={e => sw(e.target.value)} value={wish}></input>
                <h3>Что не хотите получить</h3>
                <input placeholder='Что не хотите получить ( можно будет изменить )' onChange={e => suw(e.target.value)} value={unwish}></input>
                <Button onClicked={
                    async (callback: any) => {
                        var input = document.querySelector('input[type="file"]')

                        if (input == null) return;

                        if ((input as any).files[0] != null) {
                            const resp = await uploadAvatar((input as any).files[0])

                            if (resp["ok"] != true) {
                              InvokeStringError("Не удалось изменить аватарку. Она весит <10МБ?");
                              callback(false);
                              return;
                            }
                        }

                        const resp = await setMe(JSON.stringify({
                            name: name,
                            surName: surname,
                            wish: wish,
                            unwish: unwish
                        }));

                        if (resp != null) {
                          navigate("/");
                          callback(true);
                        }
                        else {
                          InvokeStringError("Не удалось изменить профиль");
                          callback(false);
                        }
                    }
                } >Применить</Button>
            </div>
        </Panel>
        </div>
    );
}
