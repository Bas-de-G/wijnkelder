-- Verkrijgingsdatum: wanneer kreeg of kocht je de wijn? Een datum zonder
-- tijdstip, en leeg voor alles wat er al staat.
--
-- Draai dit vóór de nieuwe versie van de app live gaat: die schrijft deze kolom
-- bij elke wijn die je opslaat. Twee keer draaien kan geen kwaad.
alter table public.wines add column if not exists verkregen_op date;

-- De API houdt een kopie van het schema bij; dit laat hem de kolom meteen zien.
notify pgrst, 'reload schema';
