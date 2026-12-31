# Vantis Dishwasher Card • v0.2.0

## Actualizare prin HACS

În HACS, deschide **Vantis Dishwasher Card** și instalează actualizarea. Dacă versiunea veche apare încă, folosește **⋮ → Redownload** și reîncarcă pagina. Verifică în editor că apare v0.2.0.

La prima instalare, în **HACS → ⋮ → Custom repositories**, adaugă `https://github.com/andreidima11/vantis-dishwasher-card` la categoria **Dashboard**. Descarcă apoi cardul și reîncarcă pagina.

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

Cardul rămâne vizibil în pauză, la pornire amânată și la alarmă. Se ascunde la finalizare, în repaus, la oprire sau când mașina este indisponibilă. Îl poți vedea în editor și când este ascuns pe panou. Ca să vezi animația de finalizare, lasă dezactivată afișarea doar în timpul ciclului.

## Instalare manuală

1. Copiază doar fișierul JS din rădăcina proiectului în `/config/www/`. Dacă tocmai ai creat directorul www, repornește Home Assistant.
2. În **Setări → Panouri de control → ⋮ → Resurse**, adaugă `/local/vantis-dishwasher-card.js?v=0.2.0` ca **Modul JavaScript**. Reîncarcă pagina.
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
- Dacă sunt asociate, Smart Control trebuie să fie conectat și blocarea pentru copii dezactivată. Lipsa unui buton ascunde comanda respectivă.
- Pentru mai multe mașini, folosește **+ Adaugă** și alege senzorul fiecăreia. Glisează orizontal sau atinge numele pentru a schimba profilul.
- Modelul arată interiorul în secțiune. Poziția ilustrată a ușii nu indică starea fizică a ușii.


