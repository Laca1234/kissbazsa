# Autóalbum

Magyar nyelvű, mobilbarát személyes autóalbum. A nyitó kollázs az autók borítóképeiből áll össze, minden autó külön oldalon mutatja a saját képeit. Nincs adminfelület, bejelentkezés vagy jelszókezelés.

## Helyi indítás

1. Hozz létre egy Supabase projektet.
2. Másold a `.env.example` fájlt `.env.local` néven, majd add meg a Supabase projekt URL-jét, anon kulcsát és a webhely címét. Az Instagram-profil URL-je később adható meg.
3. Futtasd a `supabase/migrations/202612280001_initial.sql` fájl SQL-jét a Supabase SQL Editorban. Ez létrehozza az autókat, a képeket és a privát `car-gallery` tárhelyet, nyilvános, csak olvasási RLS-szabályokkal.
4. Futtasd az `npm install` és `npm run dev` parancsokat.

## Autók és képek hozzáadása

Az induló öt autó a `public/cars` mappában található, a nyitó kollázs a `public/main-cover.webp` fájl. Új helyi képeket saját autómappába másolhatsz, majd a `src/data/local-albums.json` fájlba vehetsz fel hozzájuk bejegyzést.

Az adatokat a Supabase irányítópultján vagy saját helyi eszközzel kezeld. Hozz létre egy autót a `cars` táblában, majd a kapott UUID nevű mappába töltsd fel a képeket a `car-gallery` tárhelyre. A borítókép útvonalát írd a `cars.cover_image_url` mezőbe, az összes galériaképet pedig a `car_images` táblába, a `storage_path` és `image_url` mezőkbe. A képek sorrendjét a `sort_order` határozza meg.

A weboldal csak olvasási jogosultságot használ. A publikus kulcs nem enged adatbázis- vagy tárhelymódosítást; az adatokat a Supabase projekt tulajdonosi felületéről kezeld. Az Instagram-hivatkozás a `NEXT_PUBLIC_INSTAGRAM_URL` változó beállításakor jelenik meg.

## Telepítés éles környezetbe

Kapcsold a projektet a Vercelhez, állítsd be a fenti környezeti változókat, majd telepítsd. Az éles Supabase-projekten is futtasd le a migrációt. Az autók és képek dinamikusan töltődnek be, hozzáadásukhoz nem kell újratelepíteni a weboldalt.

## Ellenőrzések

A projekt ellenőrzései: `npm run lint`, `npm run typecheck` és `npm test`.
