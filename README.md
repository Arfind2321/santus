![santusLogo](https://github.com/Arfind2321/santus/blob/1ca82a115c30b4aed99b10b9f1c6d4bc933a8a52/assets/favicon.png?raw=true)

# santus

santus - self-hosted сайт для игры в тайного санту.
[AI USAGE](https://github.com/Arfind2321/santus/blob/main/AI_USAGE.md)

## Зачем

Бывает, что группы людей хотят поиграть в тайного санту, но не хотят возиться в бумажками. Это решение прекрастно подойдёт для людей которые хотят организовать игру в тайного санту бесплатно и с возможностью кастомизации.

## Функции

* Автоматическое распределение игроков
* Аватарки, желания и их изменения из личного кабинета
* Управление игрой и участниками ( запуск, остановка, удаление игроков, удобное назначение администраторов игры )
* Просмотр кому ты даришь и управение состоянием подарка
* Просмотр всех подарков и их состояния ( кто кому дарит и на каком этапе подарок ) для администраторов
* Удобная функция выдачи подарка
* Создание и чтения qr кодов для подарков ( санта создаёт qr код, клеит его на подарок, потом ведущий сканирует код и выдаёт подарок )
* Записки к подаркам, которые можно посмотреть после вручения, либо которые могут быть зачитаны при вручении
* Поддержка как пк, так и телефона
* Светлая и тёмная тема ( зависит от темы устройства ) ( тёмная красивее :p )

## Технологии

* Backend: [ASP.NET](https://dotnet.microsoft.com/ru-ru/apps/aspnet)
* Database: [Entity Framework](https://learn.microsoft.com/ru-ru/ef/), SQLite
* Frontend: [React](https://react.dev/)
* Оркестрация: [Docker, Docker Compose](https://www.docker.com/)

## Структура проекта

* /assets - папка с ассетами сайта
* /src - папка с исходниками приложения
  * santus-api - папка с решением для api сервиса
    * santus-api - папка с проектом для api сервиса
      * Controllers - папка с контроллерами api сервиса
      * Middlewares - папка с middlewares api сервиса
      * Migrations - папка с миграциями базы данных api сервиса
      * Models - папка с моделями данных api сервиса
      * Properties - папка с параметрами запуска api сервиса
      * Service - папка с сервисами api сервиса
      * Utils - папка с инструментами api сервиса
  * santusApi-db - папка с базой данных api сервиса
  * static - папка со статическими данными приложения
    * static-img - папка с аватарками игроков
  * nginx - папка с конфигурациями nginx
  * certbot - папка для данных certbot
  * app - папка со фронтэндом
    * build - папка с скомпилированным приложением ( nginx делает запросы с эту папку через mount )
    * node_modules - папка с модулями node
    * public - папка с публичными данными для сайта
    * src - папка с исходниками сайта
      * api - папка с файлами для api запросов
      * base - папка для клишированных элементов сайта
      * models - папка с моделями данных из api
      * pages - папка с страницами сайта

    
## Источники картинок

На логотипе мем с котом с нарисованной мной шапкой. Картинка для людей без аватара нарисована мной

## Запуск

### Инструменты:

* Docker Engine
* Node, npm
* Git

1. Клонируйте репозиториий:
```shell
git clone https://github.com/Arfind2321/santus.git
cd santus
```

2. Настройка приложения для определённой среды:

   Локальная машина:
   * В файле /src/app/src/api/serverApi.js в переменной isProd выставьте false ( если запускайте фронтэнд отдельно ( например http://localhost:3000 ) от nginx и nginx работает на http://localhost ) 
   * В папке /src/nginx переименуйте config-min.conf.d в config.conf, а config.conf в config-max.conf.d
  
   Сервер:
   * В файле /src/app/src/api/serverApi.js в переменной isProd выставьте true
      * Для http в папке /src/nginx переименуйте config-min.conf.d в config.conf, а config.conf в config-max.conf.d
      * Для https в папке /src/nginx оставьте файл config.conf как есть ( либо если вы переименовали его в config-max.conf.d, верните ) и временно закомментируйте участок "server { listen 443 ssl;...".
        В этом же файле во всех строчках server_name, ssl_certificate, ssl_certificate_key выставьте ваш домен ( например /etc/letsencrypt/live/*ваш домен*/privkey.pem ).
        В файле /src/docker-compose.yml раскомментируйте участок certbot, заполнив почту и домен. Вам нужно будет запустить приложение 1 раз и получить домен, после этого закомментируйте участок обратно и раскомментируйте
        участок server в конфиге nginx.


2.1. Скомпилируйте фронтенд:
```shell
cd src/app
npm install
npm run build
```

2.2. Либо запустите его без компиляции для nginx:
```shell
cd src/app
npm install
npm run dev
```

3. Запустите сайт:
```shell
cd ..
docker compose up
```

Для перестройки бэкэнда используйте:
```shell
docker compose build santus-api
```
