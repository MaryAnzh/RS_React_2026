## Rik and Morty API

## List and pagination

1. https://rickandmortyapi.com/api/character
2. https://rickandmortyapi.com/api/character?page=2

## Search by name

3. https://rickandmortyapi.com/api/character/?name=rick
4. https://rickandmortyapi.com/api/character/?page=3&name=rick
   maryanzh_notes: результат одинаковый, 107 items

## Empty search

5. https://rickandmortyapi.com/api/character/?name=
   maryanzh_notes: дает первую страничку
   {"info":{
   "count":826,
   "pages":42,
   "next":"https://rickandmortyapi.com/api/character/?page=2",
   "prev":null},
   "results":

## Wrong name

6. https://rickandmortyapi.com/api/character/?name=zzzzzz
   { "error": "There is nothing here" }

## Page mere then exist

7. https://rickandmortyapi.com/api/character/?page=9999
   {"error":"There is nothing here"}

## Datails

8. https://rickandmortyapi.com/api/character/1

## Wrong id

9. https://rickandmortyapi.com/api/character/9999
   {"error":"Character not found"}
