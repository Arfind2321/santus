import { Link } from 'react-router';
import Button from '../base/button';
import Panel from '../base/panel';
import React from 'react';
import { register } from '../api/serverApi';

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
                  <input placeholder='Имя' onChange={e => sn(e.target.value.trim().replace(" ", "_"))}></input>
                  <input placeholder='Фамилия' onChange={e => ssn(e.target.value.trim().replace(" ", "_"))}></input>
                  <input placeholder='Что хотите получить ( можно будет изменить )' onChange={e => sw(e.target.value)}></input>
                  <input placeholder='Что не хотите получить ( можно будет изменить )' onChange={e => suw(e.target.value)}></input>
                  <Button onClicked={
                    async (callback: any) => {
                      var token = (await register(name, surname, wish, unwish))["token"];

                      setToken(token);

                      if (token != null) {
                        var myStorage = window.localStorage;
                        myStorage.setItem("token", token);
                        callback(true);
                      }
                      else {
                        callback(false);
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
                    (callback: any) => {
                      var textArea = document.getElementById("tokenArea");

                      if (textArea == null) return;

                      textArea.focus();
                      (textArea as any).select();

                      try {
                        var successful = document.execCommand('copy');
                        var msg = successful ? 'successful' : 'unsuccessful';
                        console.log('Fallback: Copying text command was ' + msg);
                        callback(true);
                      } catch (err) {
                        console.error('Fallback: Oops, unable to copy', err);
                        callback(false);
                      }
                    }
                  }>Нажмите, чтобы скопировать токен</Button>
                  <Link to="/auth">Войти</Link>
                </div>
              )
            }
            
        </div>
      </Panel>
    </div>
  );
}
