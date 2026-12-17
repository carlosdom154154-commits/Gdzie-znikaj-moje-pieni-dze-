# Gdzie znikają moje pieniądze? — strona sprzedażowa

Responsywna, statyczna strona sprzedażowa dla e-booka PDF. Do uruchomienia lokalnie lub na Netlify nie są potrzebne zależności ani proces kompilacji.

## Podgląd lokalny

Uruchom w katalogu projektu:

```powershell
python -m http.server 8000
```

Następnie otwórz `http://localhost:8000`.

## Konfiguracja przed sprzedażą

Edytuj [site-config.js](site-config.js):

- `pricePLN` — cena jako liczba w złotych, np. `49`.
- `checkoutUrl` — pełny adres bezpiecznego koszyka Naffy, Easycart lub innej platformy. Przycisk „Kup teraz” przekieruje do niego po uzupełnieniu ceny.
- `deliveryDescription` — rzeczywisty sposób dostarczenia pliku ustawiony w platformie.
- `sellerName` i `sellerEmail` — dane sprzedawcy i kontakt.
- `termsUrl`, `privacyUrl` i `consumerRightsUrl` — adresy dokumentów informacyjnych sprzedawcy.

Przycisk zakupu przekieruje do koszyka dopiero po uzupełnieniu ceny, adresu płatności, sposobu dostarczenia, danych sprzedawcy i adresów dokumentów informacyjnych. W tej wersji tych danych nie podano, więc strona pokazuje wyraźne pola do uzupełnienia i nie symuluje zakupu.

## Grafiki i plik produktu

Folder `assets` zawiera ilustrację z okładki oraz trzy wybrane podglądy stron. Pełny płatny PDF nie znajduje się w projekcie ani w publicznym katalogu strony. Po konfiguracji sprzedaży pełny plik należy udostępniać przez platformę, która obsługuje płatność i dostawę cyfrową.

## Publikacja

Projekt jest statyczny i może zostać opublikowany w katalogu głównym repozytorium Netlify. Plik `netlify.toml` ustawia katalog publikacji na `.`.
