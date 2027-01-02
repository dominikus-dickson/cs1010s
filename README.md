# CS1010S

A personal practice app for learning Python from zero. Each unit has eight steps, from guessing what code prints to writing it from scratch. Python runs in the browser, so there is nothing to install.

This is an independent study project. It is not affiliated with or endorsed by NUS and contains no course materials.

## Run it locally

```
python server.py
```

## Progress

Each person logs in with a username and password. Progress is saved in the browser first, then to that account in Firestore, so it follows the account across devices. Firestore security rules decide who can read what, and only accounts on the allow-list can use the app.

## Tests

```
node --test
```

CS1010S v1.10.1 by Dominic
