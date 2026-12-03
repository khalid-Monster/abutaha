import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
    getFirestore,
    collection,
    getDocs,
    doc,
    getDoc,
    addDoc,
    updateDoc,
    deleteDoc,
    query,
    where
  } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

  const firebaseConfig = {
    apiKey: "AIzaSyAegLyZ3VkvRqa8FxFkRRLk9jdh9utY21E",
    authDomain: "toka-7e8b9.firebaseapp.com",
    projectId: "toka-7e8b9",
    storageBucket: "toka-7e8b9.firebasestorage.app",
    messagingSenderId: "667095666141",
    appId: "1:667095666141:web:63b9dbc3adcff6f61bfa34"
  };

  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);

export {
    db,
    collection,
    getDocs,
    doc,
    getDoc,
    addDoc,
    updateDoc,
    deleteDoc,
    query,
    where
  };




  /*
  
    -- 1. السماح بقراءة وعرض الصور (SELECT)
    create policy "ItalyPizza_select_v2"
    on storage.objects for select
    to anon
    using (bucket_id = 'ItalyPizza');

    -- 2. السماح برفع الصور (INSERT)
    create policy "ItalyPizza_insert_v2"
    on storage.objects for insert
    to anon
    with check (bucket_id = 'ItalyPizza');

    -- 3. السماح بتعديل الصور (UPDATE)
    create policy "ItalyPizza_update_v2"
    on storage.objects for update
    to anon
    using (bucket_id = 'ItalyPizza')
    with check (bucket_id = 'ItalyPizza');

    -- 4. السماح بحذف الصور (DELETE)
    create policy "ItalyPizza_delete_v2"
    on storage.objects for delete
    to anon
    using (bucket_id = 'ItalyPizza');
  
  
  */