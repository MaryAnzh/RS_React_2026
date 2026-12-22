1. Base layout

- header with nav
- outlet -> page
- footer

2. Pages:
   /catalog /catalog/57?page=1&search=valu

- outlet: catalog ->
  -- left: title, description, поле поиска, cards-wrap -> cards, pagination;
  -- right: пусто ? No item selected :
  outlet:
  details (/catalog/id?page=n),
  при поиске
  /catalog/id?page=1

/about

- outlet: About -> name, description, links to RSSchool, cv

/\* -> перекидывает на
/not-found

- outlet: 404 -> title, button to catalog
