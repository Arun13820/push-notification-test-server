
# Firebase Testing Server in Node.js

This is only for testing purpose.


## Installation & Run Locally

Go to the project directory

```bash
  cd test_fcm
```

Install dependencies

```bash
  npm install
```

Start the server

```bash
  npm run start:fcm
```

Watch the server

```bash
  npm run watch:fcm
```


## API Reference

#### Check server is working or not

```http
  GET /
```

| Description                |
| :------------------------- |
| For testing server is working properly. |

#### Send Push Notification

```http
  GET /send/${deviceToken}
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `deviceToken`      | `string` | **Required**. deviceToken of item to fetch |

| Query Parameter | Type     |
| :-------- | :------- |
| `title`      | `string` 
| `body`      | `string` 



## Authors

- [@skm](https://www.github.com/skm112)

