import { Link } from 'react-router';
import Button from '../base/button';
import Panel from '../base/panel';
import React from 'react';

export default function RegisterPage() {
  const [name, sn] = React.useState('');
  const [surname, ssn] = React.useState('');
  const [wish, sw] = React.useState('');
  const [unwish, suw] = React.useState('');

  const [token, setToken] = React.useState(null);

  return (
    <div className="auth-page">
      <Panel>
        <div>
            {
              token == null ?
              (
                <div>
                  <h1>Создать аккаунт</h1>
                  <input placeholder='Имя' onChange={e => sn(e.target.value.replace(" ", "_"))}></input>
                  <input placeholder='Фамилия' onChange={e => ssn(e.target.value.replace(" ", "_"))}></input>
                  <input placeholder='Что хотите получить ( можно будет изменить )' onChange={e => sw(e.target.value)}></input>
                  <input placeholder='Что не хотите получить ( можно будет изменить )' onChange={e => suw(e.target.value)}></input>
                  <Button onClicked={
                    async () => {
                      var token = (await register(name, surname, wish, unwish))["token"];

                      setToken(token);

                      if (token != null) {
                        var myStorage = window.localStorage;
                        myStorage.setItem("token", token);
                      }
                    }
                  } >Регистрация</Button>
                  <h3>Есть аккаунт?</h3>
                  <Link to="/auth">Войти</Link>
                </div>
              ) :
              (
                <div>
                  <h1>Вы успешно создали акканунт!</h1>
                  <h2>Сохраните свой токен, чтобы снова войти в аккаунт</h2>
                  <textarea contentEditable="false" id='tokenArea'>{token}</textarea>
                  <Button onClicked={
                    () => {
                      var textArea = document.getElementById("tokenArea");

                      textArea.focus();
                      textArea.select();

                      try {
                        var successful = document.execCommand('copy');
                        var msg = successful ? 'successful' : 'unsuccessful';
                        console.log('Fallback: Copying text command was ' + msg);
                      } catch (err) {
                        console.error('Fallback: Oops, unable to copy', err);
                      }
                    }
                  }>Нажмите, чтобы сохранить токен</Button>
                  <Link to="/auth">Войти</Link>
                </div>
              )
            }
            
        </div>
      </Panel>
    </div>
  );
}

async function register(name, surname, wish, unwish) {
  try {
    var response = await fetch("/api/me/create", {
      method: "POST",
      //mode: "no-cors",
      cache: "no-cache",
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: name,
        surName: surname,
        wish: wish,
        unwish: unwish
      })
    });
    return await response.json();
  }
  catch(ex) {
    console.error(ex);
    return {"token":null};
  }
}