# CatLex

**APK downloads:** [GitHub Release v1.0.0](https://github.com/kan31da/CatLex/releases/tag/v1.0.0) | [Google Drive](https://drive.google.com/file/d/1IzPYYXWC8rFX2pDNdZ8CF0xGNgOCmPP3/view?usp=sharing)

CatLex helps cat owners discover breeds, manage their cats, and browse or favorite cats shared by the community.

## Functional Guide

Guests can log in or register. After signing in, users can access the Home, My Cats, Community, and Profile tabs.

Breed information is retrieved from an external API. Users can create, edit, delete, and favorite cat profiles. Forms validate account details and required cat information.

The app can access photos and the device’s current location.

A typical user flow is to log in, explore breeds or add a cat, then browse and favorite cats in the community. Lists display loading, error, and empty states.

## Screenshots by navigation

### Auth | Home / Breeds

| Login | Register | Breed list | Breed details |
|---|---|---|---|
| <img src="./screenshots/LoginScreen.jpg" width="180" alt="Login screen"> | <img src="./screenshots/RegisterScreen.jpg" width="180" alt="Register screen"> | <img src="./screenshots/CatListScreen.jpg" width="180" alt="Breed list"> | <img src="./screenshots/CatDetailsScreen.jpg" width="180" alt="Breed details"> |

### My Cats

| My cats | Add cat | Cat details | Edit cat |
|---|---|---|---|
| <img src="./screenshots/MyCatsScreen.jpg" width="180" alt="My cats"> | <img src="./screenshots/AddCatScreen.jpg" width="180" alt="Add cat"> | <img src="./screenshots/MyCatDetailsScreen.jpg" width="180" alt="My cat details"> | <img src="./screenshots/EditCatScreen.jpg" width="180" alt="Edit cat"> |

### Community

| Cats | Cat details | | Profile |
|---|---|---|---|
| <img src="./screenshots/CommunityCatsScreen.jpg" width="180" alt="Community cats"> | <img src="./screenshots/CommunityCatDetailsScreen.jpg" width="180" alt="Community cat details"> | &nbsp; | <img src="./screenshots/ProfileScreen.jpg" width="180" alt="Profile screen"> |


## Run locally

```sh
npm install
```

Copy `.env.example` to `.env`, add Firebase and cat API credentials, then run:

```sh
npx expo start
```