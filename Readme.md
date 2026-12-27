<div align="center">

<img src="docs/images/cover.webp" width="100%" alt="Movieverse API cover with a sample of its code">

# Movieverse API

**The API behind Movieverse, a movie portal**

<img src="https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js">
<img src="https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white" alt="Express">
<img src="https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white" alt="MongoDB">

<a href="https://github.com/imamhossenbu/movieverse"><b>movieverse</b></a>

</div>

---

## The app it powers

Screens from the Movieverse web app, which uses this API.

<table>
<tr>
<td width="50%"><img src="docs/images/screen-1.webp" alt="Home page"><br><sub>Home page</sub></td>
<td width="50%"><img src="docs/images/screen-2.webp" alt="Top-rated movies"><br><sub>Top-rated movies</sub></td>
</tr>
</table>

## Features

- List movies, and the six highest rated
- Movie details, adding, updating and deleting
- Favourites saved per user

## API routes

| Method | Route | What it does |
| --- | --- | --- |
| GET | `/movies` | All movies |
| GET | `/movie` | Six highest rated movies |
| GET, PUT, DELETE | `/movies/:id` | Read, update or delete a movie |
| POST | `/movies` | Add a movie |
| POST | `/favorites` | Save a favourite |
| GET | `/favorites/:email` | Favourites of a user |
| DELETE | `/favorites/:id` | Remove a favourite |

## Run locally

```bash
git clone https://github.com/imamhossenbu/movieverse-server.git
cd movieverse-server
```

Create a `.env` file with your own values:

```env
PORT=
MONGO_USER=
MONGO_PASSWORD=
```

Then start it:

```bash
npm install
node index.js
```
