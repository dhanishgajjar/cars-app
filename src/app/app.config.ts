import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { initializeApp, provideFirebaseApp, getApp } from '@angular/fire/app';
import { initializeFirestore, provideFirestore } from '@angular/fire/firestore';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideFirebaseApp(() =>
      initializeApp({
        projectId: 'firehawk-dbba9',
        appId: '1:1068830361174:web:f4275deb41e86d2d891df7',
        storageBucket: 'firehawk-dbba9.firebasestorage.app',
        apiKey: 'AIzaSyBnlWpYSMl6gw_Dk8oZUf-iR8C7b2zZLf0',
        authDomain: 'firehawk-dbba9.firebaseapp.com',
        messagingSenderId: '1068830361174',
      }),
    ),
    provideFirestore(() =>
      initializeFirestore(getApp(), {
        experimentalAutoDetectLongPolling: true,
      }),
    ),
  ],
};
