# Vantis Dishwasher Card • v0.5.3

Cardul a fost dezvoltat pe o mașină de spălat vase Samsung cu LocalThings. Funcționează și cu alte mărci care expun entități și stări similare în Home Assistant. Comenzile disponibile depind de integrare.

![Temele Vantis, Classic și Noctis în mod complet și compact](themes.png)

## Instalare din Home Assistant Marketplace

1. În Home Assistant 2026.11 sau mai nou, deschide **Setări → Marketplace** ca administrator și caută **Vantis Dishwasher Card**.
2. Selectează cardul, apasă **Instalează**, confirmă și reîncarcă pagina.
3. Adaugă cardul în panoul de control și alege senzorul **Progress** care raportează etapa programului. Pentru procent, alege senzorul numeric la **Entități → Progres**.

Pe versiunile Home Assistant anterioare versiunii 2026.11, caută cardul în HACS.

## Actualizare

Deschide **Setări → Actualizări**, selectează **Vantis Dishwasher Card**, instalează actualizarea și reîncarcă pagina. Configurația YAML rămâne valabilă. În setările cardului ar trebui să vezi v0.5.3.

Confirmările și mesajele de eroare nu mai afișează ID-uri de entități. Dacă ai mai multe mașini, confirmarea arată numele sau numărul mașinii selectate.

## Derulare în Setări

În **Comenzi** și **Diagnostic**, bara din dreapta arată poziția în listă. Apasă săgeata în jos pentru pagina următoare. La final, săgeata se întoarce în sus și te duce la începutul listei. Dacă toate rândurile încap, indicatorii dispar.

![Exemplu de comenzi și diagnostic](settings.png)

[Etapele ciclului](stages.png) · [Dimensiuni](sizes.png)

## Afișare în Diagnostic · v0.4.0

În **Editează cardul → Diagnostic → Afișare în Diagnostic**, alege ce vrei să apară pentru fiecare mașină.

- Pentru un panou simplu, apasă **Ascunde tot**, apoi activează doar **Apă** și **Energie**. Dacă nu rămâne niciun rând vizibil, fila dispare de pe card. O poți restabili din editor cu **Arată tot**.
- Pentru a vedea ID-urile entităților, clasele și valorile brute, activează **Detalii tehnice**. Această opțiune este dezactivată implicit.
- Ascunderea rândurilor păstrează entitățile asociate și protecțiile active. De exemplu, blocarea pentru copii funcționează în continuare.

## Ce se schimbă în v0.3.0

- **Blocare copii.** Pentru senzorii LocalThings cu clasa `lock`, Home Assistant folosește `on` pentru „Descuiată” și `off` pentru „Încuiată”. Cardul folosește acum aceeași interpretare. Activează **Detalii tehnice** pentru a verifica entitatea, clasa și valoarea în **Setări → Diagnostic**.
- **Pornire întârziată.** În **Setări → Comenzi**, trage glisorul și urmărește valoarea din dreapta. Cardul trimite valoarea când eliberezi glisorul. Limitele, pasul și unitatea vin de la entitatea **Delay start**.
- **Program și zonă de spălare.** Cardul folosește denumirile programelor disponibile în Home Assistant. Jeturile urmăresc coșul selectat.
- **Spălare și clătire.** În ambele moduri, spuma și bulele apar doar la spălare. La clătire se văd jeturi mai rapide și valuri de apă limpede.

Poți păstra configurația YAML existentă.

## Ușă deschisă și comenzi inactive

<img src="door.png" width="260" alt="Modelul cu ușa deschisă">

Codul `DoorA_Opened` de la senzorul **Alarm code** afișează „Ușă deschisă” în ambele moduri. La închiderea ușii, cardul revine la starea raportată de mașină. Reluarea programului nu se face automat din card.

Unele mașini Samsung raportează pentru scurt timp `DishA_Enable` în timpul unui program normal. Când apare doar acest cod, cardul continuă să afișeze etapa curentă, de exemplu **Prespălare**, în ambele moduri. Codul rămâne vizibil în **Setări → Diagnostic**. Celelalte alarme și erorile semnalate de senzorii de stare sau de etapă rămân vizibile.

Dacă un buton este gri, deschide pe card **Setări → Diagnostic → Starea comenzilor**. Verifică entitatea asociată și motivul afișat. Pentru program, zonă și opțiuni, deschide **Setări → Comenzi**. Verifică și că ai ieșit din editor și că ai dezactivat **Aspect → Doar afișare**.

## Cardul compact pe prima pagină

![Exemplu de spălare la 44%](compact.gif)

1. Copiază cardul configurat pe prima pagină. Astfel păstrezi identificatorii entităților și poți lăsa cardul original în format complet.
2. În editorul copiei, deschide **Aspect** și activează **Mod compact**.
3. Activează **Afișează doar în timpul ciclului**. Lasă înălțimea cardului pe automat.

Dacă editezi direct YAML, adaugă aceste două linii în configurația existentă.

```yaml
compact: true
active_only: true
```

Atinge cardul pentru comenzile complete. Săgeata în sus îl restrânge. În timpul spălării și clătirii, două valuri se deplasează în sensuri opuse pe fundul cuvei.

Cardul rămâne vizibil în pauză, la pornire amânată, cu ușa deschisă și la alarmă. Se ascunde la finalizare, în repaus, la oprire sau când mașina este indisponibilă. Îl poți vedea în editor și când este ascuns pe panou. Ca să vezi animația de finalizare, lasă dezactivată afișarea doar în timpul ciclului.

## Instalare manuală

1. Copiază doar fișierul JS din rădăcina proiectului în `/config/www/`. Dacă tocmai ai creat directorul www, repornește Home Assistant.
2. În **Setări → Panouri de control → ⋮ → Resurse**, adaugă `/local/vantis-dishwasher-card.js?v=0.5.3` ca **Modul JavaScript**. Reîncarcă pagina.
3. Editează panoul și adaugă **Vantis Dishwasher Card**. La primul câmp alege **Progress**, senzorul care în captură arată „Washing”.
4. În **Entități**, apasă **Completează de pe dispozitiv**. Verifică asocierile de aici și din **Diagnostic**. Dacă un câmp lipsește, alege manual entitatea aferentă. Cardul caută doar potriviri unice pe același dispozitiv.
5. În **Aspect**, poți activa **Doar afișare** cât timp verifici datele. Pentru comenzi, dezactivează opțiunea după verificare. Schimbarea senzorului principal în editor șterge asocierile manuale ale profilului.

## Entitățile din capturi

| În aplicație | În card | Cheia YAML |
| --- | --- | --- |
| Progress · Washing | Etapa pentru animație | entity |
| Progress percent · 44% | Bara de progres | progress_entity |
| Completion time · 63 m | Timpul rămas | completion_time_entity |
| Estimated finish | Ora finalizării | estimated_finish_entity |
| Machine state · Active | Starea mașinii | machine_state_entity |
| Running | În funcțiune | running_entity |
| Cycle · Delicate | Program | cycle_entity |
| Wash zone | Coșurile spălate | wash_zone_entity |
| Smart Control | Conexiune | smart_control_entity |
| Child lock | Blocare copii | child_lock_entity |

Restul cheilor sunt în exemplul complet din README. ID-urile de acolo sunt fictive. În Home Assistant poți afla ID-ul exact deschizând entitatea și apăsând rotița de setări.

## Utilizare

- **Setări → Comenzi** afișează opțiunile disponibile. Schimbă programul și zona când mașina este pregătită. Unitatea pentru pornirea întârziată vine de la entitatea numerică.
- **Setări → Diagnostic** arată valorile raportate. Consumul de apă și energie poate fi cumulativ. Cardul nu îl atribuie automat programului curent.
- Pornirea, reluarea, oprirea și alimentarea cer confirmare. Pauza se trimite imediat. Reluarea folosește butonul Start dacă integrarea îl acceptă. Cardul așteaptă până la 12 secunde actualizarea stării. Verifică mașina înainte să repeți o comandă neconfirmată.
- Blocarea pentru copii activă oprește toate comenzile. Pentru pornire și reluare, închide ușa și verifică Smart Control și blocarea pentru copii dacă senzorii sunt asociați.
- Smart Control deconectat nu mai blochează alimentarea, opțiunile, pauza sau oprirea. Disponibilitatea fiecărei entități se verifică separat. Mașina sau integrarea poate refuza o comandă. De exemplu, unele programe pot fi schimbate doar înainte de pornire.
- Pentru mai multe mașini, folosește **+ Adaugă** și alege senzorul fiecăreia. Glisează orizontal sau atinge numele pentru a schimba profilul.
- Modelul arată interiorul în secțiune. Ușa coborâtă apare la un semnal explicit de ușă deschisă.
