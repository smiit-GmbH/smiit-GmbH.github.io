import type { LocalizedBlogPost } from "@/lib/blog"

// ---------------------------------------------------------------------------
// Post: Vom Fileserver nach SharePoint – Erfahrungen aus einer Migration im Mittelstand
// ---------------------------------------------------------------------------

const FS = "/assets/blog/fileserver-sharepoint"

const fileserverSharepoint: LocalizedBlogPost = {
  de: {
    slug: "fileserver-to-sharepoint-migration",
    category: "strategy",
    datePublished: "2026-11-30",
    dateModified: "2026-11-30",
    author: "Noah Neßlauer",
    title: "Vom Fileserver nach SharePoint: Was wir bei einer Migration im Mittelstand gelernt haben",
    shortTitle: "Vom Fileserver nach SharePoint",
    excerpt:
      "Ein Fileserver mit gewachsenen Strukturen, eine Migration für zwei Abteilungen, die den Anfang machen, und ein Migrationstool, das uns mehr beschäftigt hat als geplant. Ein Erfahrungsbericht mit dem, was funktioniert hat, was wir heute anders machen würden und wie ein Mittelständler den Umstieg schafft – ausreichend sicher und Compliance-konform, aber ohne unnötige Bürokratie.",
    coverImage: {
      url: `${FS}/cover.webp`,
      width: 1748,
      height: 1026,
      alt: "Vom Fileserver mit den Laufwerken K:\\ und L:\\ zu SharePoint Online mit je einer Teams-Site für Marketing und Vertrieb, jeweils mit den Bibliotheken Allgemein, Produktbereich A, Produktbereich B und Vertriebsweg",
    },

    blocks: [
      // 01 ------------------------------------------------------------------
      { type: "heading", text: "Ausgangslage: Zwei Laufwerksbuchstaben, fast 100.000 Dateien & keine Regeln" },
      {
        type: "paragraph",
        text: "Die meisten Fileserver im Mittelstand sind nicht geplant, sondern gewachsen. So auch bei unserem Kunden, einem produzierenden Mittelständler mit mehreren Vertriebsbereichen: Zwei Netzlaufwerke, fast 100.000 Dateien und 370 GB, verteilt auf Ordner, deren Namen Geschichte erzählen – „Archiv_1“, „AARCHIV“, „Vertrieb & Marketing“ neben „Marketing“, nummerierte Ordner mit Lücken in der Nummerierung. Jeder wusste ungefähr, wo seine Dateien liegen. Niemand wusste, was davon noch gebraucht wird.",
      },
      {
        type: "paragraph",
        text: "Das Ziel war klar umrissen: Marketing und Vertrieb sollten als erste Bereiche von Netzlaufwerken auf SharePoint Online umziehen – je eine Teams-Site pro Abteilung, darin vier Dokumentbibliotheken mit identischem Aufbau (Allgemein, zwei Produktbereiche & ein Vertriebsweg). Nicht der ganze Fileserver auf einmal, sondern zwei Abteilungen, die den Anfang machen. Das Werkzeug: Microsoft Migration Manager. Er ist für Dateifreigaben nach SharePoint kostenlos, nimmt Berechtigungen und Zeitstempel mit und arbeitet inkrementell.",
      },
      {
        type: "image",
        src: `${FS}/ausgangslage.webp`,
        width: 3692,
        height: 1450,
        maxWidth: 1040,
        alt: "Vorher und nachher: Bisher zwei Netzlaufwerke K:\\ und L:\\ mit gewachsenen Ordnern wie Archiv_1, AARCHIV, Vertrieb & Marketing, Marketing, nummerierten Ordnern mit Lücken und Projektordnern je Mitarbeiter, insgesamt fast 100.000 Dateien und 370 GB. Ziel ist SharePoint Online mit je einer Teams-Site für Marketing und Vertrieb, jeweils mit den Bibliotheken Allgemein, Produktbereich A, Produktbereich B und Vertriebsweg. Dazwischen der Migration Manager.",
        caption: "Von gewachsenen Laufwerken zu einer fachlich gegliederten Zielstruktur: zwei Teams-Sites mit identischem Aufbau als Anfang.",
      },
      {
        type: "paragraph",
        text: "Was folgte, war technisch weniger spektakulär, als wir dachten, dafür aber organisatorisch anspruchsvoller. Der eigentliche Aufwand lag nicht im Kopieren der Daten, sondern in den Entscheidungen davor und in der Betreuung danach. Dieser Beitrag beschreibt beides – inklusive der Stellen, an denen wir mit zu viel Best Practice gestartet sind und wieder einen Schritt zurück machen mussten.",
      },

      // 02 ------------------------------------------------------------------
      { type: "heading", text: "Mit den richtigen Abteilungen anfangen" },
      {
        type: "paragraph",
        text: "Die wichtigste Entscheidung im Projekt fiel, bevor eine einzige Datei bewegt wurde: Wer macht den Anfang? Wir haben bewusst nicht mit der größten Abteilung begonnen und auch nicht mit der, die den ältesten Datenbestand hatte. Sondern mit zwei Bereichen, in denen Mitarbeitende saßen, die das neue System wirklich wollten – die sich über gemeinsames Bearbeiten, Versionierung und Zugriff vom Handy gefreut haben, statt sie als Zumutung zu empfinden.",
      },
      {
        type: "paragraph",
        text: "Der Effekt war größer als erwartet. Nach der Migration hieß es in anderen Abteilungen nicht mehr „Müssen wir das auch machen?“, sondern „Wann sind wir dran?“. Die Kollegen aus Marketing und Vertrieb haben in Meetings nebenbei Links zu SharePoint-Dokumenten geteilt statt Anhänge zu verschicken, und das hat mehr überzeugt als jede Präsentation von uns.",
      },
      {
        type: "paragraph",
        text: "Das ist keine Zufallsbeobachtung, sondern gut belegt. In der Forschung zur Technologieakzeptanz ist der soziale Einfluss – die Wahrnehmung, dass wichtige Kollegen ein System nutzen und gut finden – einer der vier zentralen Treiber dafür, ob Menschen eine neue Technologie annehmen. Rogers beschreibt in seiner Diffusionstheorie, dass Innovationen sich über frühe Anwender verbreiten, und dass die Beobachtbarkeit der Ergebnisse die Verbreitung beschleunigt. Und Kotter nennt in seiner Analyse gescheiterter Veränderungsprojekte das Fehlen geplanter kurzfristiger Erfolge als einen der acht Hauptfehler: Ohne sichtbare, eindeutige Ergebnisse geben viele Menschen auf oder sind skeptisch gegenüber der Veränderung.",
        refs: [1, 2, 3],
      },
      {
        type: "paragraph",
        text: "Für die Praxis heißt das: Die Pilotabteilung sollte nicht als „Testobjekt“ betrachtet werden, bei der man sich noch zu viele Fehler erlauben darf. Sie zeigt dem Rest des Unternehmens im Idealfall, dass die Veränderung wünschenswert ist. Sie muss deshalb gut laufen, und zwar sichtbar. Dafür lohnt es sich, dort mehr Betreuung zu investieren als später im Rollout – dazu mehr in Abschnitt 07.",
      },

      // 03 ------------------------------------------------------------------
      { type: "heading", text: "Erst auswerten, dann entscheiden lassen – und zwar den Kunden" },
      {
        type: "paragraph",
        text: "Unser größter methodischer Fehler: Wir haben zu spät skriptbasiert ausgewertet. In der ersten Phase haben wir Ordnerstrukturen per Hand abgeglichen, Zielpfade in Excel-Tabellen gepflegt und Fragen wie „Soll das Archiv mit?“ im Gespräch geklärt. Das funktioniert bei 20 Ordnern. Bei 380 Ordnergruppen und 83.000 Dateien funktioniert es nicht mehr, und man merkt es erst, wenn man mittendrin steckt.",
      },
      {
        type: "paragraph",
        text: "Was wir inzwischen als Standard etabliert haben: Vor jeder Entscheidung läuft ein Skript über den kompletten Fileserver und schreibt für jede Datei Pfad, Typ, Größe, letzte Änderung und Pfadlänge in eine Tabelle. Darauf setzt ein kleines Regelwerk auf, das jede Datei automatisch mit einer Empfehlung versieht:",
      },
      {
        type: "bullets",
        items: [
          "**Löschen:** temporäre Systemdateien (Thumbs.db, ~$-Dateien, .tmp), leere Dateien, ältere Fassungen einer Versionsgruppe, sehr alte Mediendateien ohne Geschäftsbezug.",
          "**Fachlich prüfen:** Dateinamen mit Begriffen wie „Zugangsdaten“, alte Geschäftsdokumente mit möglicher Aufbewahrungsfrist, länger nicht geänderte Dateien, alles in Archivordnern.",
          "**Behalten:** alles Aktuelle ohne Auffälligkeiten.",
        ],
      },
      {
        type: "paragraph",
        text: "Die Schwellenwerte – ab welchem Alter „alt“ beginnt, welche Dokumenttypen geschützt sind, welche Ordnerbegriffe als Archiv gelten – stehen als Parameter in einem eigenen Blatt und lassen sich pro Bereich anpassen. Bei unserem Kunden kam dabei heraus, dass rund 30 Prozent der Dateien seit über fünf Jahren nicht angefasst worden waren; sie machten 40 Prozent des Volumens aus. Allein über 2.000 Dateien waren temporäre Systemdateien, die niemand bewusst angelegt hatte.",
      },
      {
        type: "grid",
        items: [
          { title: "~30 %", description: "der Dateien seit über fünf Jahren nicht mehr geändert" },
          { title: "40 %", description: "des Volumens entfallen auf diese alten Dateien" },
          { title: "> 2.000", description: "temporäre Systemdateien, die niemand bewusst angelegt hat" },
          { title: "~ 1/4", description: "der über 350 entschiedenen Ordnergruppen bewusst nicht migriert" },
        ],
      },
      {
        type: "paragraph",
        text: "Der entscheidende Punkt ist aber nicht die Auswertung, sondern die Arbeitsteilung bei den Entscheidungen. Die Zielstruktur haben wir vorab gemeinsam mit dem Kunden konzipiert und festgelegt: welche Sites entstehen, welche Bibliotheken sie enthalten und nach welcher Logik gegliedert wird – fachlich nach Marketing und Vertrieb mit Produktbereichen darunter, statt wie bisher nach Personen, bei denen Mitarbeiter A seine Marketingprojekte und Mitarbeiterin B ihre Vertriebsprojekte in je eigenen Ordnern pflegte – mal nach Fachbereich, mal nach Produktgruppe gegliedert. Dieses Konzept stand, bevor die erste Ordnerliste erstellt wurde.",
      },
      {
        type: "paragraph",
        text: "Was wir dann dem Kunden übergeben, ist eine Liste aller Ordner bis zur zweiten oder dritten Hierarchieebene, mit Dateianzahl, Volumen, jüngster Änderung und unserer Empfehlung. Der Fachbereich entscheidet je Ordner innerhalb der vorgegebenen Struktur: Gehört der Ordner eher zu Marketing oder zu Vertrieb? Eher zu Produktgruppe A oder B? Sollen alte Dateien mit? Ab welchem Alter darf gelöscht werden? Gilt eine Aufbewahrungsfrist? Eine Entscheidung auf Ordnerebene gilt für alle Dateien darin, einzelne Dateien können übersteuert werden. Bei unserem Kunden wurden auf diese Weise über 350 Ordnergruppen entschieden; etwa ein Viertel davon bewusst nicht migriert.",
      },
      {
        type: "image",
        src: `${FS}/auswertung.webp`,
        width: 3632,
        height: 1358,
        maxWidth: 1040,
        alt: "Arbeitsteilung bei der Auswertung: Vorab ist die Zielstruktur gemeinsam festgelegt. smiit wertet aus und empfiehlt: 1. Skript über den kompletten Fileserver, 2. Tabelle je Datei mit Pfad, Typ, Größe, letzter Änderung und Pfadlänge, 3. Regelwerk mit anpassbaren Schwellenwerten, 4. Empfehlung je Datei: Löschen, Fachlich prüfen oder Behalten. Übergabe als Ordnerliste bis zur zweiten oder dritten Ebene. Der Fachbereich entscheidet je Ordner über Zielbereich, alte Dateien und Aufbewahrungsfristen, einzelne Dateien sind übersteuerbar. Sicherheitsnetz: Der Fileserver wird gesperrt, nicht gelöscht.",
        caption: "Wir werten aus und empfehlen, der Fachbereich entscheidet – je Ordner, innerhalb einer vorab festgelegten Zielstruktur.",
      },
      {
        type: "paragraph",
        text: "Warum wir die Entscheidung nicht selbst treffen: Wir können erkennen, dass eine Datei alt ist. Ob sie wichtig ist, weiß nur der Fachbereich – und nur er kann die Verantwortung dafür tragen, dass etwas gelöscht wird. Dass das schwerfällt, ist normal: Sweeten, Sillence und Neave beschreiben in einer qualitativen Studie, dass Menschen digitale Daten häufen, Schwierigkeiten beim Löschen haben und beides mit Ängsten verbunden ist, im Arbeitskontext ebenso wie privat.",
        refs: [4],
      },
      {
        type: "paragraph",
        text: "Eine regelbasierte Empfehlung mit Zahlen daneben macht das Löschen leichter, weil sie die Entscheidung von „Brauche ich das noch?“ zu „Stimmt die Regel?“ verschiebt. Und es gibt ein Sicherheitsnetz: Erst einmal bleibt alles auf dem Fileserver, der nur gesperrt, nicht gelöscht wird. Der Entscheider weiß also, dass Dateien zur Not noch nachgezogen werden können – und ist damit eher bereit, einen Ordner bewusst nicht zu migrieren.",
      },
      {
        type: "paragraph",
        text: "Unsere Lehre: Die Auswertung gehört an den Anfang, nicht in die Mitte. Sie kostet ein paar Stunden Skript & Vorbereitung und einen Workshop mit dem Fachbereich – und spart Wochen an Nachfragen, Nachmigrationen und Diskussionen über Ordner, die am Ende niemand vermisst.",
      },

      // 04 ------------------------------------------------------------------
      { type: "heading", text: "Governance mit Augenmaß: Wo Best Practice an der Praxis gescheitert ist" },
      {
        type: "paragraph",
        text: "Wir sind mit einem Governance-Rahmen gestartet, der sich an dem orientiert, was Microsoft und die einschlägigen Sicherheitsleitfäden empfehlen: fünf Bausteine – Identität und Zugriff, Information Governance, Datenschutz und Wiederherstellung, Betriebsmodell, Endgeräte und Synchronisation – mit jeweils einem empfohlenen Standard, Regeln und Umsetzungsschritten. Das Dokument ist gut. Das Problem war, dass wir einige Regeln beschlossen haben, bevor wir verstanden hatten, wie der Kunde mit seinen Partnern arbeitet.",
      },
      {
        type: "paragraph",
        text: "Das deutlichste Beispiel: Externes Teilen. Best Practice sagt: Gastzugriffe laufen nach 90 Tagen ab, Gäste dürfen nicht weiterteilen, sensible Bereiche bleiben intern, anonyme Links sind tenantweit deaktiviert. Alles richtig – aber für ein Marketing, das täglich Bilddaten mit Agenturen, Druckereien und Handelspartnern austauscht, im Alltag nicht umsetzbar. Die Folge war absehbar: Dateien wanderten per E-Mail-Anhang und über private Transferdienste, also genau dorthin, wo keine Governance mehr greift.",
      },
      {
        type: "paragraph",
        text: "Auch das ist ein bekanntes Muster. Adams und Sasse haben schon 1999 gezeigt, dass Nutzer Sicherheitsmechanismen umgehen, wenn diese mit ihrer Arbeitsweise kollidieren – und dass Sicherheitsabteilungen daraus fälschlich schließen, die Nutzer seien das Problem. Beautement, Sasse und Wonham beschreiben das als „Compliance Budget“: Mitarbeitende haben nur ein begrenztes Maß an Aufwand, das sie für Sicherheitsregeln aufbringen; ist es aufgebraucht, weichen sie aus. Haag und Eckhardt ordnen genau solche Ausweichbewegungen als Schatten-IT ein, die entsteht, wenn Mitarbeitende die offizielle IT oder deren Richtlinien als Hindernis für ihre Arbeit wahrnehmen – mit dem Hinweis, dass Verbote die Nutzung eher in die Heimlichkeit treiben, als sie zu beenden.",
        refs: [5, 6, 7],
      },
      {
        type: "paragraph",
        text: "Was wir geändert haben: Externe Freigaben funktionieren weiterhin nur mit einem Gastzugriff. So weiß die IT immer, wer genau wo Zugriff hat. Sie sind fachlich verantwortet, und Vorgesetzte müssen das Teilen mit einem Externen nicht freigeben – außer in besonders kritischen Bereichen. Die Zugriffe laufen weiterhin nach 90 Tagen ab, können dann aber eben von allen Mitarbeitern in wenigen Klicks neu vergeben werden, wenn sie noch erforderlich sind. Die restriktiven Regeln gelten dort, wo sie hingehören: bei Vertrags-, Finanz- und Personaldaten.",
      },
      {
        type: "image",
        src: `${FS}/externes-teilen.webp`,
        width: 3552,
        height: 1478,
        maxWidth: 1040,
        alt: "Externes Teilen vorher und nachher: Gestartet mit Best Practice in Reinform – Gastzugriffe laufen nach 90 Tagen ab, Gäste dürfen nicht weiterteilen, sensible Bereiche bleiben intern, anonyme Links sind tenantweit deaktiviert. Im Alltag nicht umsetzbar, Dateien wandern per E-Mail-Anhang und private Transferdienste: Schatten-IT statt Governance. Angepasst: Externe Freigabe nur über Gastzugriff, Ablauf nach 90 Tagen mit einfacher Neuvergabe, fachlich verantwortet ohne Freigabe durch Vorgesetzte außer in kritischen Bereichen, restriktive Regeln nur für Vertrags-, Finanz- und Personaldaten.",
        caption: "Gleiches Sicherheitsziel, andere Regeln: Wer das Teilen erschwert, verlagert es nur in Kanäle ohne Governance.",
      },
      {
        type: "paragraph",
        text: "Die allgemeinere Lehre betrifft den Umfang: Für einen Mittelständler mit einer kleinen IT ist ein vollständiger Governance-Katalog zu viel auf einmal. Wir haben deshalb jeden Baustein mit einem Status versehen – erledigt, dokumentiert, aufgeschoben, offen – und bewusst Dinge zurückgestellt: Metadaten und Dokumenttypen (erst, wenn Suche und Prozesse sie brauchen), regelmäßige Access Reviews (erst, wenn die Berechtigungsstruktur steht).",
      },
      {
        type: "paragraph",
        text: "Was sofort umgesetzt wurde: gruppenbasierte Berechtigungen, verpflichtende Mehrfaktor-Authentifizierung über Conditional Access, Versionierung, ein dokumentierter Offboarding-Ablauf & ein Backup-Konzept. Das ist die Mindestausstattung. Alles andere kommt, wenn es einen konkreten Anlass gibt – nicht, weil es im Katalog steht.",
      },
      {
        type: "image",
        src: `${FS}/governance-stufen.webp`,
        width: 3512,
        height: 1374,
        maxWidth: 1040,
        alt: "Governance in Stufen: Stufe 1, die Mindestausstattung, wird sofort umgesetzt – gruppenbasierte Berechtigungen, MFA über Conditional Access, Versionierung, dokumentierter Offboarding-Ablauf und Backup-Konzept. Stufe 2 folgt mit konkretem Anlass: Metadaten und Dokumenttypen, wenn Suche und Prozesse sie brauchen, und regelmäßige Access Reviews, wenn die Berechtigungsstruktur steht. Grundlage sind fünf Bausteine: Identität & Zugriff, Information Governance, Datenschutz & Wiederherstellung, Betriebsmodell, Endgeräte & Synchronisation.",
        caption: "Governance in Stufen: Die Mindestausstattung sofort, alles Weitere erst mit konkretem Anlass.",
      },

      // 05 ------------------------------------------------------------------
      { type: "heading", text: "Lizenzen vorher prüfen: Was E3 bei Aufbewahrung und Löschregeln kann – und was nicht" },
      {
        type: "paragraph",
        text: "Die zweite Stelle, an der wir zu optimistisch waren: Wir hatten dem Kunden Löschregeln je Ordner versprochen – „Dateien, die fünf Jahre nicht geändert wurden, werden automatisch gelöscht“ – und erst bei der Umsetzung festgestellt, dass die Lizenz das so nicht hergibt.",
      },
      {
        type: "paragraph",
        text: "Microsoft Purview bietet dafür zwei Mechanismen: Aufbewahrungsrichtlinien, die für eine ganze Site gelten, und Aufbewahrungsbezeichnungen, die auf einzelne Dateien angewendet werden. Mit Microsoft 365 E3 oder Business Premium sind beide enthalten – aber mit einer Einschränkung, die in der Praxis den Unterschied macht: Eine Bezeichnung als Standard auf eine Bibliothek oder einen Ordner zu legen, sodass neue Dateien sie automatisch erben, ist laut Microsofts Lizenzbeschreibung den E5-Plänen vorbehalten, genau wie das regelbasierte automatische Anwenden. Mit E3 bleibt das manuelle Anwenden auf Dateien – das geht für hunderte Dateien in einem Rutsch, erfasst aber keine Dateien, die später hinzukommen.",
        refs: [8],
      },
      {
        type: "table",
        headers: ["Funktion", "E3 / Business Premium", "E5"],
        rows: [
          ["Aufbewahrungsrichtlinie für eine ganze Site", "ja", "ja"],
          ["Aufbewahrungsbezeichnung manuell auf Dateien anwenden", "ja", "ja"],
          ["Bezeichnung als Standard auf Bibliothek oder Ordner (neue Dateien erben sie)", "nein", "ja"],
          ["Bezeichnung regelbasiert automatisch anwenden", "nein", "ja"],
        ],
      },
      {
        type: "paragraph",
        text: "Was das Portal zulässt und was die Lizenz erlaubt, sind dabei zwei verschiedene Dinge: Microsoft erzwingt diese Lizenzgrenzen nicht technisch, sondern vertraglich. Die Ordner-Standardbezeichnung lässt sich mit E3 anklicken; sie zu nutzen, wäre trotzdem ein Lizenzverstoß. Für uns als Dienstleister heißt das, den lizenzsauberen Weg zu wählen und ihn zu dokumentieren.",
      },
      { type: "paragraph", text: "Unser Vorgehen mit E3 sieht jetzt so aus:" },
      {
        type: "numbered",
        items: [
          {
            title: "Site-Richtlinie für den Standardfall",
            description:
              "Eine Aufbewahrungsrichtlinie „nach fünf Jahren seit letzter Änderung löschen“ auf die Sites, für die der Kunde das als Regel festgelegt hat. Sie erfasst neue Dateien automatisch.",
          },
          {
            title: "Manuelle Bezeichnungen für Ausnahmen",
            description:
              "Ordner, die der Kunde behalten will, bekommen eine Bezeichnung „Aufbewahren“ auf ihren Dateien – eine Bezeichnung hat Vorrang vor der Richtlinie. Ordner mit gesetzlicher Aufbewahrungsfrist (Jahresabschlüsse, Gutschriften, Zollunterlagen) bekommen eine Bezeichnung mit der passenden Frist.",
          },
          {
            title: "Jährlicher Nachlauf",
            description:
              "Eine gefilterte Ansicht „Bezeichnung ist leer“ zeigt, welche neuen Dateien in Ausnahmeordnern noch nachgelabelt werden müssen. Das ist der Preis dafür, kein E5 zu kaufen – und bei einem Mittelständler meist der günstigere.",
          },
        ],
      },
      {
        type: "image",
        src: `${FS}/aufbewahrung-e3.webp`,
        width: 3512,
        height: 1314,
        maxWidth: 1040,
        alt: "Aufbewahrung mit E3: Eine Site-Richtlinie „nach fünf Jahren seit letzter Änderung löschen“ gilt für die ganze Site und erfasst neue Dateien automatisch. In Ordnern ohne Ausnahme greift die Richtlinie. In Ausnahmeordnern tragen Dateien die manuell vergebene Bezeichnung „Aufbewahren“, die Vorrang vor der Richtlinie hat; neue Dateien sind noch ohne Bezeichnung. Jahresabschlüsse, Gutschriften und Zollunterlagen erhalten eine Bezeichnung mit gesetzlicher Frist. Ein jährlicher Nachlauf über die Ansicht „Bezeichnung ist leer“ findet neue Dateien, die nachgelabelt werden müssen.",
        caption: "Lizenzsauber mit E3: Die Site-Richtlinie deckt den Standard ab, Ausnahmen werden manuell bezeichnet und einmal im Jahr nachgezogen.",
      },
      {
        type: "paragraph",
        text: "Für reines Aufräumen ohne Compliance-Anspruch gibt es noch eine dritte Variante: ein geplanter Power-Automate-Flow, der in definierten Ordnern Dateien älter als X Jahre in den Papierkorb verschiebt. Keine Zusatzlizenz, aber auch kein Nachweis, keine Dispositionsprüfung und ein Flow, den jemand pflegen muss.",
      },
      {
        type: "paragraph",
        text: "Die Lehre ist simpel und trotzdem leicht zu übersehen: Die Lizenzfrage gehört in den ersten Workshop, nicht in die Umsetzung. Wer dem Kunden Löschregeln je Ordner zusagt, sollte vorher wissen, ob dessen Lizenz sie automatisch kann – oder ob er einen jährlichen Termin im Kalender braucht.",
      },

      // 06 ------------------------------------------------------------------
      { type: "heading", text: "Technische Hürden: Der Migration Manager und sein Zwischenspeicher" },
      {
        type: "paragraph",
        text: "Microsofts Migration Manager ist für Fileserver-Migrationen ein gutes Werkzeug: kostenlos, inkrementell, mit Berechtigungsübernahme und Berichten. Aber er hat Eigenheiten, die in keiner Einführung stehen und uns zusammengenommen etwa zwei Wochen gekostet haben.",
      },

      { type: "subheading", text: "Der Agent paketiert lokal – und braucht dafür Platz" },
      {
        type: "paragraph",
        text: "Die verbreitete Annahme ist, dass bei einer Cloud-Migration alles in der Cloud passiert. Beim Migration Manager stimmt das nur zur Hälfte. Der Agent läuft auf einem Windows-Rechner im Netz des Kunden, liest die Dateien vom Fileserver, verpackt sie lokal in Migrationspakete und lädt erst diese Pakete nach Azure hoch, von wo SharePoint sie einspielt. Der Arbeitsordner dafür liegt standardmäßig im Benutzerprofil des Agent-Kontos auf Laufwerk C:.",
      },
      {
        type: "image",
        src: `${FS}/migration-manager.webp`,
        width: 3632,
        height: 1248,
        maxWidth: 1040,
        alt: "Ablauf im Migration Manager: Der Agent auf einem Windows-Rechner im Netz des Kunden liest die Dateien vom Fileserver und schnürt sie lokal zu Paketen. Der Arbeitsordner liegt im Benutzerprofil auf C:, der Platzbedarf entspricht etwa der Größe der Aufgabe und summiert sich über parallele Aufgaben. Danach werden die Pakete nach Azure hochgeladen und von SharePoint eingespielt. Hinweise: Fehler 0x02040012 „Temporary storage on your local computer is too low“ sowie die Faustregel – größte Aufgabe kleiner als 60 % des freien Platzes, große Ordner in Unterordner-Aufgaben schneiden, nur eine große Aufgabe zur Zeit.",
        caption: "Die Cloud-Migration beginnt auf Laufwerk C: Der Agent paketiert lokal, bevor irgendetwas nach Azure geht.",
      },
      {
        type: "paragraph",
        text: "Unsere ersten Aufgaben mit 48 GB und 193 GB sind mit dem Fehler 0x02040012 „Temporary storage on your local computer is too low“ stehen geblieben – nach 159 gelesenen und null hochgeladenen Dateien. Microsoft dokumentiert den Fehler mit dem Hinweis, dass der Agent das Paket lokal zwischenspeichert und der freie Platz auf dem Laufwerk des Arbeitsordners größer sein muss als die zu migrierende Dateifreigabe. Auf dem Agent-Rechner waren rund 40 GB frei. Zwei Aufgaben parallel gestartet, und der Platz war weg.",
        refs: [9],
      },
      { type: "paragraph", text: "Die Lösung bestand aus drei Teilen:" },
      {
        type: "bullets",
        items: [
          "**Laufwerk vergrößern.** Mit dem klassischen Stolperstein, dass die virtuelle Platte zwar gewachsen war, die Windows-Partition aber nicht, bis jemand sie in der Datenträgerverwaltung erweitert hat.",
          "**Große Ordner aufteilen.** Die großen Ordner wurden in Aufgaben je Unterordner aufgeteilt – aus einer 48-GB-Aufgabe wurden 22, die größte davon 27 GB, und alle liefen in einer Nacht durch.",
          "**Nur eine große Aufgabe zur Zeit.** Der Platzbedarf summiert sich über parallele Aufgaben; nach Abschluss räumt der Agent die Pakete selbst wieder weg.",
        ],
      },
      {
        type: "paragraph",
        text: "Die Faustregel, die wir seitdem verwenden: **größte einzelne Aufgabe kleiner als 60 Prozent des freien Platzes auf dem Arbeitsordner-Laufwerk.**",
      },

      { type: "subheading", text: "Pfadlängen, versteckte Dateien, Ziel-Vorlagen" },
      { type: "paragraph", text: "Drei kleinere Dinge, die man vorher wissen sollte:" },
      {
        type: "bullets",
        items: [
          "**Pfadlänge.** SharePoint erlaubt 400 Zeichen für den gesamten Zielpfad. Bei uns betraf das sechs Dateien – Produktbilder in InDesign-Paketordnern, deren Dateiname die komplette Produktbeschreibung enthielt. Der Migration Manager kürzt nichts automatisch; die Dateien werden als Scan-Fehler markiert und schlicht nicht übertragen. Die skriptbasierte Analyse aus Abschnitt 03 zeigt solche Pfade vorher an – bei uns kam sie dafür zu spät.",
          "**Thumbs.db.** Windows legt in Bilderordnern versteckte Vorschaubild-Caches an. Der Migration Manager nimmt sie standardmäßig mit, wenn das Herausfiltern versteckter Dateien nicht aktiv ist. In Druckdaten-Ordnern fiel das nicht auf, in Bildarchiven schon. Die Einstellung gehört vor den ersten Start, nicht danach.",
          "**Ziele per CSV.** Wer mehr als eine Handvoll Aufgaben hat, setzt die Ziele nicht im Klick-Dialog, sondern über die CSV-Vorlage, die der Migration Manager im Dialog „Ziele hinzufügen“ selbst erzeugt. Sie enthält alle offenen Aufgaben mit ihren Quellpfaden; man trägt Site-URL, Bibliotheksnamen und Zielordner ein. Zwei Fallstricke: Der Bibliotheksname ist der interne Name aus der URL, nicht der Anzeigename – Umlaute fehlen dort. Und die erste Datenzeile wird zur Validierung genutzt; eine Zeile ohne Ziel an dieser Stelle lässt den gesamten Upload scheitern.",
        ],
        itemRefs: { 2: [10] },
      },

      { type: "subheading", text: "Was nicht das Problem war" },
      {
        type: "paragraph",
        text: "Nach Abbrüchen haben wir uns gefragt, ob bereits migrierte Dateien beim Neustart doppelt landen oder überschrieben werden. Weder noch: Der Migration Manager gleicht gegen das Ziel ab und überträgt nur, was fehlt oder sich geändert hat – auch bei einer neu angelegten Aufgabe mit demselben Zielpfad. Ein Abbruch kostet Zeit, nie Daten. Das zu wissen, nimmt viel Druck aus solchen Nächten.",
      },

      // 07 ------------------------------------------------------------------
      { type: "heading", text: "Einführung und Betreuung: Die ersten sechs Wochen entscheiden" },
      {
        type: "paragraph",
        text: "Die Migration ist der kleinere Teil des Projekts. Der größere beginnt, wenn die Dateien in SharePoint liegen und die Mitarbeitenden am Montagmorgen zum ersten Mal nicht mehr auf K:\\ klicken können. In dieser Phase entscheidet sich, ob das neue System als Verbesserung oder als Zumutung erlebt wird – und diese Wahrnehmung ist später kaum noch zu drehen.",
      },
      { type: "paragraph", text: "Drei Dinge haben sich bewährt:" },
      {
        type: "bullets",
        items: [
          "**Wöchentliche Feedback-Termine.** In den ersten Wochen ein fester, kurzer Termin pro Abteilung: Was hat nicht funktioniert? Was wurde gesucht und nicht gefunden? Dort werden Fragen beantwortet, kleine Schulungen eingebaut und Probleme direkt behoben. Der Termin hat auch eine zweite Funktion: Er signalisiert, dass Probleme erwartet werden und nicht an den Mitarbeitenden liegen.",
          "**Kurze, konkrete Beiträge statt Handbuch.** Niemand liest ein 40-seitiges SharePoint-Handbuch. Gelesen werden kurze Beiträge mit einem Thema: „So teilst du eine Datei mit einer Agentur“, „So stellst du eine alte Version wieder her“, „So findest du Dateien, die vorher auf L:\\ lagen“. Jeweils ein Screenshot, fünf Sätze, im Teams-Kanal der Abteilung. Das zeigt nebenbei, was alles möglich ist – Versionierung, gleichzeitiges Bearbeiten, Zugriff vom Handy – ohne dass es nach Schulung aussieht.",
          "**Erreichbarkeit, wenn es klemmt.** Der wichtigste Punkt. Wenn eine Datei nicht geöffnet werden kann, der Sync hängt oder ein Ordner fehlt, muss innerhalb von Stunden jemand helfen, nicht innerhalb von Tagen. Sonst passiert, was wir in anderen Projekten beobachtet haben: Die Mitarbeitenden legen sich lokale Kopien an, arbeiten wieder per E-Mail-Anhang, und nach vier Wochen ist SharePoint das System, „mit dem nichts klappt“. Die Frustration richtet sich dann nicht gegen das konkrete Problem, sondern gegen die Cloud insgesamt.",
        ],
      },
      {
        type: "paragraph",
        text: "Auch das deckt sich mit der Forschung. In der UTAUT, dem meistzitierten Modell zur Technologieakzeptanz, sind die unterstützenden Rahmenbedingungen – die Wahrnehmung, dass organisatorische und technische Infrastruktur zur Nutzung des Systems vorhanden ist – ein direkter Treiber des tatsächlichen Nutzungsverhaltens. Kotter beschreibt Unterkommunikation als einen der häufigsten Fehler in Veränderungsprojekten: Eine Vision einmal zu verkünden und sich dann zu wundern, dass niemand sie verstanden hat. Die wöchentlichen Termine und die kurzen Beiträge sind unsere Antwort darauf – Kommunikation über viele kleine Kanäle statt über eine Kick-off-Präsentation.",
        refs: [1, 3],
      },
      {
        type: "paragraph",
        text: "Der Aufwand dafür ist überschaubar: In den ersten sechs Wochen etwa ein halber Tag pro Woche und Abteilung. Danach nimmt der Bedarf spürbar ab, weil die Mitarbeitenden sich gegenseitig helfen – und weil die Pilotabteilung inzwischen selbst erklärt, wie es geht.",
      },

      // 08 ------------------------------------------------------------------
      { type: "heading", text: "Fazit: Was wir beim nächsten Mal anders machen" },
      {
        type: "paragraph",
        text: "Die Migration ist durch, die beiden Pilotabteilungen arbeiten in SharePoint, die nächsten Bereiche stehen an. Technisch ist das Ergebnis das, was wir geplant hatten. Methodisch haben wir unterwegs die Reihenfolge geändert – und genau das ist die eigentliche Erkenntnis aus dem Projekt.",
      },

      { type: "subheading", text: "Lessons learned" },
      {
        type: "numbered",
        items: [
          {
            title: "Mit denen anfangen, die wollen",
            description:
              "Die Pilotabteilung ist ein Schaufenster. Sie muss sichtbar gut laufen, damit die anderen nachziehen wollen statt müssen.",
          },
          {
            title: "Skript vor Workshop",
            description:
              "Den kompletten Fileserver auswerten, bevor eine Entscheidung fällt. Regelbasierte Empfehlungen je Datei, Entscheidung je Ordner – durch den Fachbereich, nicht durch uns.",
          },
          {
            title: "Arbeitsweise vor Best Practice",
            description:
              "Erst verstehen, wie der Kunde mit Partnern, Agenturen und Lieferanten arbeitet. Dann die Regeln festlegen. Zu strenge Vorgaben führen nicht zu mehr Sicherheit, sondern zu Umgehung.",
          },
          {
            title: "Lizenz vor Zusage",
            description:
              "Nichts versprechen, was die Lizenz nicht automatisch kann. Retention und Löschregeln je Ordner sind mit E3 nur manuell oder über Umwege möglich.",
          },
          {
            title: "Governance in Stufen",
            description:
              "Mindestausstattung sofort – Gruppenberechtigungen, MFA, Versionierung, Offboarding. Alles Weitere mit Status „aufgeschoben“ und konkretem Anlass.",
          },
          {
            title: "Platz auf dem Agent-Rechner",
            description:
              "Freier Speicher auf dem Laufwerk des Arbeitsordners größer als die größte Aufgabe; große Ordner in Unterordner-Aufgaben aufteilen; eine große Aufgabe zur Zeit.",
          },
          {
            title: "Betreuung einplanen, nicht hoffen",
            description:
              "Wöchentliche Termine, kurze Beiträge, schnelle Hilfe in den ersten sechs Wochen – als fester Projektbestandteil mit Budget.",
          },
        ],
      },

      { type: "subheading", text: "Checkliste für den nächsten Umstieg" },
      {
        type: "bullets",
        items: [
          "Pilotabteilungen ausgewählt – nach Bereitschaft, nicht nach Größe",
          "Fileserver skriptbasiert ausgewertet (Pfad, Typ, Größe, Alter, Pfadlänge, temporäre Dateien)",
          "Ordnerliste an den Fachbereich: Ziel, Übernahmeregel, Altersgrenze, Aufbewahrungsfrist je Ordner",
          "Arbeitsweise mit Externen erfasst, Freigaberegeln daran ausgerichtet",
          "Lizenzumfang für Retention und Löschung geklärt, Vorgehen festgelegt",
          "Governance-Bausteine mit Status versehen: sofort, dokumentiert, aufgeschoben",
          "Agent-Rechner mit ausreichend freiem Speicher, Aufgaben nach Größe geschnitten",
          "Versteckte Dateien gefiltert, Pfadlängen vorab bereinigt",
          "Feedback-Termine und Kurzbeiträge für die ersten sechs Wochen geplant",
        ],
      },
      {
        type: "paragraph",
        text: "**Sie planen den Umstieg von Netzlaufwerken auf SharePoint?** Wir begleiten Mittelständler von der Auswertung des Fileservers über die Migration bis zur Einführung in den Abteilungen – mit so viel Governance wie nötig und so wenig Bürokratie wie möglich. Sprechen Sie uns für ein unverbindliches Erstgespräch an.",
      },
    ],

    faq: [
      {
        question: "Warum nicht den ganzen Fileserver auf einmal migrieren?",
        answer:
          "Weil dann niemand da ist, der den anderen zeigt, dass es funktioniert. Wir starten bewusst mit Abteilungen, die offen für das neue System sind: Sie zeigen den Kolleginnen und Kollegen im Alltag, dass die Arbeit damit leichter wird – und machen so aus „Müssen wir das auch?“ ein „Wann sind wir dran?“. Die Mitarbeitenden mitzunehmen ist wichtiger als die technische Umsetzung selbst. Und Fehler in der Governance sind bei zwei Abteilungen korrigierbar, bei zwölf nicht.",
      },
      {
        question: "Reicht der Migration Manager, oder braucht es ein kommerzielles Tool?",
        answer:
          "Für Fileserver nach SharePoint reicht er in den meisten Fällen. Die Grenzen liegen beim lokalen Zwischenspeicher und bei der Bedienung; beides lässt sich mit Planung ausgleichen. Kommerzielle Werkzeuge lohnen sich bei vielen Quellen, komplexen Berechtigungen oder Tenant-zu-Tenant-Szenarien.",
      },
      {
        question: "Wie lange dauert so ein Projekt?",
        answer:
          "Bei zwei Abteilungen und rund 300 bis 400 GB: etwa sechs bis acht Wochen von der Auswertung bis zum Ende der intensiven Betreuung. Voraussetzung dafür sind eine saubere Planung, die rechtzeitig sichergestellten Berechtigungen und Zugänge, das Vermeiden der Fehler, die wir in diesem Beitrag beschrieben haben, und eine gute, schnelle Zusammenarbeit mit dem Kunden bei Abstimmungen und Entscheidungen. Wer weder den Kunden noch eine solche Migration bereits kennt, sollte eher mit rund zwölf Wochen planen. Die reine Datenübertragung macht davon nur wenige Nächte aus.",
      },
      {
        question: "Was ist mit den Dateien, die nicht migriert wurden?",
        answer:
          "Sie bleiben auf dem Fileserver, der für eine Übergangszeit schreibgeschützt weiterläuft. Wie lange, legt der Kunde fest – und die Frist darf ruhig großzügig sein; sechs bis zwölf Monate können zu kurz sein. Denn die Entscheider sollen sich trauen, einen Ordner nicht zu migrieren, wenn er zu 90 Prozent nicht mehr gebraucht wird. Steht die Abschaltung kurz bevor, wirken die verbleibenden 10 Prozent Risiko zu groß, und am Ende wird doch fast alles migriert. Das Gefühl „Wir haben es ja noch für den Notfall“ ist deshalb ein wichtiger Teil des Aufräumens.",
      },
    ],

    sources: [
      {
        title: "Venkatesh, Morris, Davis & Davis (2003): User Acceptance of Information Technology – Toward a Unified View (MIS Quarterly, 27(3), 425–478)",
        url: "https://doi.org/10.2307/30036540",
      },
      {
        title: "Rogers (2003): Diffusion of Innovations, 5. Auflage (Free Press, New York)",
      },
      {
        title: "Kotter (1995): Leading Change – Why Transformation Efforts Fail (Harvard Business Review, 73(2), 59–67)",
      },
      {
        title: "Sweeten, Sillence & Neave (2018): Digital Hoarding Behaviours – Underlying Motivations and Potential Negative Consequences (Computers in Human Behavior, 85, 54–60)",
        url: "https://doi.org/10.1016/j.chb.2018.03.031",
      },
      {
        title: "Adams & Sasse (1999): Users Are Not the Enemy (Communications of the ACM, 42(12), 40–46)",
        url: "https://doi.org/10.1145/322796.322806",
      },
      {
        title: "Beautement, Sasse & Wonham (2008): The Compliance Budget – Managing Security Behaviour in Organisations (NSPW ’08, ACM, 47–58)",
        url: "https://doi.org/10.1145/1595676.1595684",
      },
      {
        title: "Haag & Eckhardt (2017): Shadow IT (Business & Information Systems Engineering, 59(6), 469–473)",
        url: "https://doi.org/10.1007/s12599-017-0497-x",
      },
      {
        title: "Microsoft Learn: Microsoft Purview Service Description – Data Lifecycle Management and Records Management (abgerufen am 30.11.2026)",
        url: "https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description",
      },
      {
        title: "Microsoft Learn: Troubleshoot Migration Manager (abgerufen am 30.11.2026)",
        url: "https://learn.microsoft.com/en-ie/sharepointmigration/mm-troubleshoot",
      },
      {
        title: "Microsoft Learn: Bulk Upload Tasks into Migration Manager Using a CSV or JSON File (abgerufen am 30.11.2026)",
        url: "https://learn.microsoft.com/en-us/sharepointmigration/mm-bulk-upload-format-csv-json",
      },
      {
        title: "Microsoft Learn: Create and Apply Retention Labels",
        url: "https://learn.microsoft.com/en-us/purview/create-apply-retention-labels",
      },
      {
        title: "Microsoft Learn: Learn about Retention Policies and Retention Labels",
        url: "https://learn.microsoft.com/en-us/purview/retention",
      },
    ],

    relatedServicePath: "services/strategy",
    keywords: [
      "Fileserver Migration",
      "SharePoint Migration",
      "SharePoint Online",
      "Microsoft Migration Manager",
      "Microsoft 365 Governance",
      "Microsoft Purview",
      "Aufbewahrungsrichtlinien",
      "Microsoft 365 E3",
      "Externes Teilen",
      "Change Management",
      "Mittelstand",
    ],
    metaTitle: "Vom Fileserver nach SharePoint: Lessons learned aus dem Mittelstand | smiit",
    metaDescription:
      "Erfahrungsbericht einer Fileserver-Migration nach SharePoint Online: Pilotabteilungen, skriptbasierte Auswertung, Governance mit Augenmaß, E3-Lizenzgrenzen bei Aufbewahrung und Hürden im Migration Manager.",
  },
  en: {
    slug: "fileserver-to-sharepoint-migration",
    category: "strategy",
    datePublished: "2026-11-30",
    dateModified: "2026-11-30",
    author: "Noah Neßlauer",
    title: "From file server to SharePoint: What we learned from a migration at a mid-sized company",
    shortTitle: "From file server to SharePoint",
    excerpt:
      "A file server with organically grown structures, a migration for two departments leading the way, and a migration tool that kept us busier than planned. A first-hand account of what worked, what we would do differently today and how a mid-sized company can make the switch – secure and compliant enough, but without unnecessary bureaucracy.",
    coverImage: {
      url: `${FS}/cover-en.webp`,
      width: 1748,
      height: 1026,
      alt: "From a file server with drives K:\\ and L:\\ to SharePoint Online with one Teams site each for marketing and sales, each containing the libraries General, Product area A, Product area B and Sales channel",
    },

    blocks: [
      // 01 ------------------------------------------------------------------
      { type: "heading", text: "Starting point: Two drive letters, almost 100,000 files & no rules" },
      {
        type: "paragraph",
        text: "Most file servers at mid-sized companies are not planned, they grow. Our customer, a mid-sized manufacturer with several sales divisions, was no exception: two network drives, almost 100,000 files and 370 GB, spread across folders whose names tell a story – “Archiv_1”, “AARCHIV”, “Sales & Marketing” next to “Marketing”, numbered folders with gaps in the numbering. Everyone roughly knew where their files were. Nobody knew which of them were still needed.",
      },
      {
        type: "paragraph",
        text: "The goal was clearly defined: marketing and sales were to be the first areas to move from network drives to SharePoint Online – one Teams site per department, each containing four document libraries with an identical structure (General, two product areas & one sales channel). Not the whole file server at once, but two departments leading the way. The tool: Microsoft Migration Manager. It is free for moving file shares to SharePoint, carries over permissions and timestamps, and works incrementally.",
      },
      {
        type: "image",
        src: `${FS}/ausgangslage-en.webp`,
        width: 3692,
        height: 1450,
        maxWidth: 1040,
        alt: "Before and after: previously two network drives K:\\ and L:\\ with organically grown folders such as Archiv_1, AARCHIV, Sales & Marketing, Marketing, numbered folders with gaps and project folders per employee, almost 100,000 files and 370 GB in total. The target is SharePoint Online with one Teams site each for marketing and sales, each with the libraries General, Product area A, Product area B and Sales channel. Migration Manager sits in between.",
        caption: "From organically grown drives to a target structure organised by function: two Teams sites with an identical structure as the starting point.",
      },
      {
        type: "paragraph",
        text: "What followed was technically less spectacular than we expected, but organisationally more demanding. The real effort was not in copying the data, but in the decisions before and the support afterwards. This article covers both – including the places where we started with too much best practice and had to take a step back.",
      },

      // 02 ------------------------------------------------------------------
      { type: "heading", text: "Start with the right departments" },
      {
        type: "paragraph",
        text: "The most important decision in the project was made before a single file was moved: who goes first? We deliberately did not start with the largest department, nor with the one holding the oldest data. Instead, we chose two areas whose people genuinely wanted the new system – who were looking forward to co-authoring, versioning and access from their phones rather than seeing them as an imposition.",
      },
      {
        type: "paragraph",
        text: "The effect was bigger than expected. After the migration, other departments no longer asked “Do we have to do this too?” but “When is it our turn?”. Colleagues from marketing and sales casually shared links to SharePoint documents in meetings instead of sending attachments, and that convinced people more than any presentation of ours.",
      },
      {
        type: "paragraph",
        text: "This is not a chance observation; it is well documented. In research on technology acceptance, social influence – the perception that important colleagues use and value a system – is one of the four key drivers of whether people adopt a new technology. In his diffusion theory, Rogers describes how innovations spread through early adopters, and how the observability of results accelerates adoption. And in his analysis of failed change initiatives, Kotter lists the failure to plan for short-term wins as one of eight key errors: without visible, unambiguous results, many people give up or remain sceptical of the change.",
        refs: [1, 2, 3],
      },
      {
        type: "paragraph",
        text: "In practice, this means the pilot department should not be treated as a “test subject” where plenty of mistakes are still acceptable. Ideally, it shows the rest of the company that the change is desirable. It therefore has to go well, and visibly so. That makes it worth investing more support there than later in the rollout – more on this in section 07.",
      },

      // 03 ------------------------------------------------------------------
      { type: "heading", text: "Analyse first, then let the customer decide" },
      {
        type: "paragraph",
        text: "Our biggest methodological mistake: we started script-based analysis too late. In the first phase, we compared folder structures by hand, maintained target paths in Excel spreadsheets and clarified questions like “Should the archive come along?” in conversation. That works for 20 folders. With 380 folder groups and 83,000 files it no longer does, and you only notice once you are in the middle of it.",
      },
      {
        type: "paragraph",
        text: "What we have since established as standard: before any decision, a script runs across the entire file server and writes path, type, size, last modified date and path length for every file into a table. A small rule set on top of it automatically gives each file a recommendation:",
      },
      {
        type: "bullets",
        items: [
          "**Delete:** temporary system files (Thumbs.db, ~$ files, .tmp), empty files, older versions within a version group, very old media files with no business relevance.",
          "**Business review:** file names containing terms such as “credentials”, old business documents with a possible retention period, files not changed for a long time, everything in archive folders.",
          "**Keep:** everything current without anything unusual.",
        ],
      },
      {
        type: "paragraph",
        text: "The thresholds – at what age “old” begins, which document types are protected, which folder terms count as archive – are parameters on a separate sheet and can be adjusted per area. For our customer, it turned out that around 30 percent of the files had not been touched in over five years; they accounted for 40 percent of the volume. More than 2,000 files alone were temporary system files that nobody had created intentionally.",
      },
      {
        type: "grid",
        items: [
          { title: "~30%", description: "of files not changed in more than five years" },
          { title: "40%", description: "of the volume is taken up by these old files" },
          { title: "> 2,000", description: "temporary system files nobody created intentionally" },
          { title: "~ 1/4", description: "of the more than 350 folder groups decided were deliberately not migrated" },
        ],
      },
      {
        type: "paragraph",
        text: "The crucial point, however, is not the analysis but how the decisions are divided up. We designed and agreed the target structure with the customer up front: which sites are created, which libraries they contain and the logic behind the structure – by function, with marketing and sales and product areas below them, instead of by person as before, where employee A kept his marketing projects and employee B her sales projects in their own folders – sometimes organised by department, sometimes by product group. This concept was in place before the first folder list was created.",
      },
      {
        type: "paragraph",
        text: "What we then hand over to the customer is a list of all folders down to the second or third level, with file count, volume, latest change and our recommendation. The business unit decides per folder within the given structure: does the folder belong to marketing or sales? To product group A or B? Should old files come along? From what age may files be deleted? Does a retention period apply? A decision at folder level applies to all files in it; individual files can be overridden. This way, our customer decided on more than 350 folder groups; about a quarter of them were deliberately not migrated.",
      },
      {
        type: "image",
        src: `${FS}/auswertung-en.webp`,
        width: 3632,
        height: 1358,
        maxWidth: 1040,
        alt: "Division of work in the analysis: the target structure is agreed jointly up front. smiit analyses and recommends: 1. a script across the entire file server, 2. a table per file with path, type, size, last modified date and path length, 3. a rule set with adjustable thresholds, 4. a recommendation per file: delete, business review or keep. Handover as a folder list down to the second or third level. The business unit decides per folder on target area, old files and retention periods; individual files can be overridden. Safety net: the file server is locked, not deleted.",
        caption: "We analyse and recommend, the business unit decides – per folder, within a target structure agreed up front.",
      },
      {
        type: "paragraph",
        text: "Why we don't make the decision ourselves: we can tell that a file is old. Whether it matters, only the business unit knows – and only it can take responsibility for something being deleted. Finding that hard is normal: in a qualitative study, Sweeten, Sillence and Neave describe how people hoard digital data, struggle to delete it and associate both with anxiety, at work as well as in private.",
        refs: [4],
      },
      {
        type: "paragraph",
        text: "A rule-based recommendation with numbers next to it makes deleting easier, because it shifts the decision from “Do I still need this?” to “Is the rule right?”. And there is a safety net: for now, everything stays on the file server, which is only locked, not deleted. Decision-makers know that files can still be moved over if needed – and are therefore more willing to deliberately leave a folder behind.",
      },
      {
        type: "paragraph",
        text: "Our lesson: the analysis belongs at the beginning, not in the middle. It costs a few hours of scripting & preparation and one workshop with the business unit – and saves weeks of follow-up questions, re-migrations and discussions about folders nobody misses in the end.",
      },

      // 04 ------------------------------------------------------------------
      { type: "heading", text: "Governance with a sense of proportion: Where best practice failed in practice" },
      {
        type: "paragraph",
        text: "We started with a governance framework based on what Microsoft and the relevant security guidelines recommend: five building blocks – identity and access, information governance, data protection and recovery, operating model, devices and sync – each with a recommended standard, rules and implementation steps. The document is good. The problem was that we adopted some rules before we understood how the customer works with its partners.",
      },
      {
        type: "paragraph",
        text: "The clearest example: external sharing. Best practice says guest access expires after 90 days, guests may not reshare, sensitive areas stay internal, anonymous links are disabled tenant-wide. All correct – but unworkable in day-to-day practice for a marketing team that exchanges image files with agencies, printers and retail partners every day. The consequence was predictable: files travelled as email attachments and through private transfer services – exactly where governance no longer applies.",
      },
      {
        type: "paragraph",
        text: "This, too, is a familiar pattern. As early as 1999, Adams and Sasse showed that users circumvent security mechanisms when they clash with the way they work – and that security departments wrongly conclude from this that users are the problem. Beautement, Sasse and Wonham describe this as a “compliance budget”: employees only have a limited amount of effort to spend on security rules; once it is used up, they find workarounds. Haag and Eckhardt classify exactly such workarounds as shadow IT, which emerges when employees perceive official IT or its policies as an obstacle to their work – noting that bans tend to drive usage underground rather than end it.",
        refs: [5, 6, 7],
      },
      {
        type: "paragraph",
        text: "What we changed: external sharing still only works with guest access, so IT always knows exactly who has access where. Sharing is owned by the business, and managers do not have to approve sharing with an external party – except in particularly critical areas. Access still expires after 90 days, but any employee can renew it in a few clicks if it is still needed. The restrictive rules apply where they belong: to contract, financial and HR data.",
      },
      {
        type: "image",
        src: `${FS}/externes-teilen-en.webp`,
        width: 3552,
        height: 1478,
        maxWidth: 1040,
        alt: "External sharing before and after: started with textbook best practice – guest access expires after 90 days, guests may not reshare, sensitive areas stay internal, anonymous links disabled tenant-wide. Unworkable day to day, files travel as email attachments and through private transfer services: shadow IT instead of governance. Adjusted: external sharing only via guest access, expiry after 90 days with easy renewal, owned by the business without manager approval except in critical areas, restrictive rules only for contract, financial and HR data.",
        caption: "Same security goal, different rules: making sharing harder only pushes it into channels without governance.",
      },
      {
        type: "paragraph",
        text: "The broader lesson concerns scope: for a mid-sized company with a small IT team, a complete governance catalogue is too much at once. We therefore gave each building block a status – done, documented, deferred, open – and deliberately put things on hold: metadata and content types (only once search and processes need them), regular access reviews (only once the permission structure is in place).",
      },
      {
        type: "paragraph",
        text: "What was implemented right away: group-based permissions, mandatory multi-factor authentication via Conditional Access, versioning, a documented offboarding process & a backup concept. That is the minimum baseline. Everything else comes when there is a concrete reason – not because it is in the catalogue.",
      },
      {
        type: "image",
        src: `${FS}/governance-stufen-en.webp`,
        width: 3512,
        height: 1374,
        maxWidth: 1040,
        alt: "Governance in stages: stage 1, the minimum baseline, is implemented right away – group-based permissions, MFA via Conditional Access, versioning, a documented offboarding process and a backup concept. Stage 2 follows when there is a concrete need: metadata and content types once search and processes need them, and regular access reviews once the permission structure is in place. The basis is five building blocks: identity & access, information governance, data protection & recovery, operating model, devices & sync.",
        caption: "Governance in stages: the minimum baseline right away, everything else only when there is a concrete need.",
      },

      // 05 ------------------------------------------------------------------
      { type: "heading", text: "Check licences first: What E3 can – and cannot – do for retention and deletion rules" },
      {
        type: "paragraph",
        text: "The second place where we were too optimistic: we had promised the customer deletion rules per folder – “files not modified for five years are deleted automatically” – and only discovered during implementation that the licence does not allow this.",
      },
      {
        type: "paragraph",
        text: "Microsoft Purview offers two mechanisms for this: retention policies, which apply to an entire site, and retention labels, which are applied to individual files. Both are included with Microsoft 365 E3 or Business Premium – but with a restriction that makes the difference in practice: applying a label as the default to a library or folder, so that new files inherit it automatically, is reserved for the E5 plans according to Microsoft's licensing description, just like rule-based automatic application. With E3, you are left with applying labels to files manually – which works for hundreds of files in one go, but does not cover files added later.",
        refs: [8],
      },
      {
        type: "table",
        headers: ["Capability", "E3 / Business Premium", "E5"],
        rows: [
          ["Retention policy for an entire site", "yes", "yes"],
          ["Apply retention labels to files manually", "yes", "yes"],
          ["Default label on a library or folder (new files inherit it)", "no", "yes"],
          ["Apply labels automatically based on rules", "no", "yes"],
        ],
      },
      {
        type: "paragraph",
        text: "What the portal allows and what the licence permits are two different things: Microsoft does not enforce these licence limits technically, but contractually. The default folder label can be selected with E3; using it would still be a licence violation. For us as a service provider, that means choosing the licence-compliant route and documenting it.",
      },
      { type: "paragraph", text: "Our approach with E3 now looks like this:" },
      {
        type: "numbered",
        items: [
          {
            title: "Site policy for the default case",
            description:
              "A retention policy “delete five years after last modification” on the sites for which the customer has set this as the rule. It covers new files automatically.",
          },
          {
            title: "Manual labels for exceptions",
            description:
              "Folders the customer wants to keep get a “Keep” label on their files – a label takes precedence over the policy. Folders with a statutory retention period (annual financial statements, credit notes, customs documents) get a label with the appropriate period.",
          },
          {
            title: "Annual follow-up",
            description:
              "A filtered view “Retention label is empty” shows which new files in exception folders still need to be labelled. That is the price of not buying E5 – and for a mid-sized company usually the cheaper one.",
          },
        ],
      },
      {
        type: "image",
        src: `${FS}/aufbewahrung-e3-en.webp`,
        width: 3512,
        height: 1314,
        maxWidth: 1040,
        alt: "Retention with E3: a site policy “delete five years after last modification” applies to the whole site and covers new files automatically. In folders without an exception, the policy applies. In exception folders, files carry the manually applied “Keep” label, which takes precedence over the policy; new files have no label yet. Annual financial statements, credit notes and customs documents receive a label with a statutory retention period. An annual follow-up using the view “Retention label is empty” finds new files that still need a label.",
        caption: "Licence-compliant with E3: the site policy covers the default, exceptions are labelled manually and caught up once a year.",
      },
      {
        type: "paragraph",
        text: "For pure clean-up without compliance requirements, there is a third option: a scheduled Power Automate flow that moves files older than X years in defined folders to the recycle bin. No additional licence, but also no audit trail, no disposition review, and a flow that someone has to maintain.",
      },
      {
        type: "paragraph",
        text: "The lesson is simple and yet easy to miss: the licensing question belongs in the first workshop, not in the implementation. Anyone promising a customer deletion rules per folder should know beforehand whether the customer's licence can do this automatically – or whether they need an annual appointment in the calendar.",
      },

      // 06 ------------------------------------------------------------------
      { type: "heading", text: "Technical hurdles: Migration Manager and its local cache" },
      {
        type: "paragraph",
        text: "Microsoft's Migration Manager is a good tool for file server migrations: free, incremental, with permission migration and reports. But it has quirks that are not in any introduction and that, taken together, cost us about two weeks.",
      },

      { type: "subheading", text: "The agent packages locally – and needs space to do so" },
      {
        type: "paragraph",
        text: "The common assumption is that in a cloud migration, everything happens in the cloud. With Migration Manager, that is only half true. The agent runs on a Windows machine on the customer's network, reads the files from the file server, bundles them locally into migration packages and only then uploads these packages to Azure, from where SharePoint imports them. By default, the working folder for this sits in the agent account's user profile on drive C:.",
      },
      {
        type: "image",
        src: `${FS}/migration-manager-en.webp`,
        width: 3632,
        height: 1196,
        maxWidth: 1040,
        alt: "How Migration Manager works: the agent on a Windows machine on the customer network reads files from the file server and bundles them into packages locally. The working folder is in the user profile on C:; the space needed roughly equals the size of the task and adds up across parallel tasks. The packages are then uploaded to Azure and imported by SharePoint. Notes: error 0x02040012 “Temporary storage on your local computer is too low” and the rule of thumb – largest task below 60% of free space, split large folders into subfolder tasks, only one large task at a time.",
        caption: "The cloud migration starts on drive C: the agent packages locally before anything goes to Azure.",
      },
      {
        type: "paragraph",
        text: "Our first tasks of 48 GB and 193 GB stalled with error 0x02040012 “Temporary storage on your local computer is too low” – after 159 files scanned and zero uploaded. Microsoft documents the error, noting that the agent caches the package locally and that the free space on the working folder's drive must be larger than the file share being migrated. The agent machine had about 40 GB free. Two tasks started in parallel, and the space was gone.",
        refs: [9],
      },
      { type: "paragraph", text: "The solution had three parts:" },
      {
        type: "bullets",
        items: [
          "**Enlarge the drive.** With the classic pitfall that the virtual disk had grown, but the Windows partition had not – until someone extended it in Disk Management.",
          "**Split large folders.** The large folders were split into tasks per subfolder – one 48 GB task became 22, the largest of them 27 GB, and all of them ran through in a single night.",
          "**Only one large task at a time.** Space requirements add up across parallel tasks; once finished, the agent cleans up the packages itself.",
        ],
      },
      {
        type: "paragraph",
        text: "The rule of thumb we have used ever since: **the largest single task should be smaller than 60 percent of the free space on the working folder's drive.**",
      },

      { type: "subheading", text: "Path lengths, hidden files, target templates" },
      { type: "paragraph", text: "Three smaller things worth knowing in advance:" },
      {
        type: "bullets",
        items: [
          "**Path length.** SharePoint allows 400 characters for the entire target path. For us, this affected six files – product images in InDesign package folders whose file names contained the complete product description. Migration Manager does not shorten anything automatically; the files are flagged as scan errors and simply not transferred. The script-based analysis from section 03 shows such paths in advance – in our case it came too late for that.",
          "**Thumbs.db.** Windows creates hidden thumbnail caches in image folders. Migration Manager includes them by default unless filtering out hidden files is enabled. In print data folders this went unnoticed, in image archives it did not. The setting belongs before the first run, not after.",
          "**Targets via CSV.** If you have more than a handful of tasks, don't set the targets in the click dialog, but via the CSV template that Migration Manager itself generates in the “Add destinations” dialog. It contains all open tasks with their source paths; you fill in the site URL, library name and target folder. Two pitfalls: the library name is the internal name from the URL, not the display name – umlauts are missing there. And the first data row is used for validation; a row without a target in that position makes the entire upload fail.",
        ],
        itemRefs: { 2: [10] },
      },

      { type: "subheading", text: "What wasn't the problem" },
      {
        type: "paragraph",
        text: "After aborted runs, we wondered whether files that had already been migrated would end up duplicated or overwritten on restart. Neither: Migration Manager compares against the target and only transfers what is missing or has changed – even with a newly created task using the same target path. An abort costs time, never data. Knowing that takes a lot of pressure out of those nights.",
      },

      // 07 ------------------------------------------------------------------
      { type: "heading", text: "Rollout and support: The first six weeks decide" },
      {
        type: "paragraph",
        text: "The migration is the smaller part of the project. The bigger part begins when the files are in SharePoint and, on Monday morning, employees can no longer click on K:\\ for the first time. This phase decides whether the new system is experienced as an improvement or an imposition – and that perception is hard to turn around later.",
      },
      { type: "paragraph", text: "Three things have proven their worth:" },
      {
        type: "bullets",
        items: [
          "**Weekly feedback sessions.** In the first weeks, a fixed, short slot per department: What didn't work? What did people look for and not find? Questions are answered, small training sessions are built in and problems are fixed on the spot. The session has a second function, too: it signals that problems are expected and are not the employees' fault.",
          "**Short, concrete posts instead of a manual.** Nobody reads a 40-page SharePoint manual. What people do read are short posts on a single topic: “How to share a file with an agency”, “How to restore an old version”, “How to find files that used to be on L:\\”. One screenshot, five sentences, in the department's Teams channel each time. Along the way, this shows what is possible – versioning, co-authoring, access from your phone – without feeling like training.",
          "**Being reachable when things get stuck.** The most important point. When a file won't open, sync hangs or a folder is missing, someone has to help within hours, not days. Otherwise, what we have seen in other projects happens: employees create local copies, go back to email attachments, and after four weeks SharePoint is the system “where nothing works”. The frustration is then no longer directed at the specific problem, but at the cloud as a whole.",
        ],
      },
      {
        type: "paragraph",
        text: "This, too, is consistent with research. In UTAUT, the most cited model of technology acceptance, facilitating conditions – the perception that the organisational and technical infrastructure to use the system is in place – directly drive actual usage behaviour. Kotter describes under-communication as one of the most common mistakes in change initiatives: announcing a vision once and then wondering why nobody understood it. The weekly sessions and short posts are our answer – communication through many small channels instead of one kick-off presentation.",
        refs: [1, 3],
      },
      {
        type: "paragraph",
        text: "The effort is manageable: in the first six weeks, roughly half a day per week and department. After that, the need drops noticeably, because employees help each other – and because the pilot department now explains how things work itself.",
      },

      // 08 ------------------------------------------------------------------
      { type: "heading", text: "Conclusion: What we will do differently next time" },
      {
        type: "paragraph",
        text: "The migration is done, both pilot departments are working in SharePoint, the next areas are lined up. Technically, the result is what we planned. Methodologically, we changed the order along the way – and that is the real insight from the project.",
      },

      { type: "subheading", text: "Lessons learned" },
      {
        type: "numbered",
        items: [
          {
            title: "Start with those who want it",
            description:
              "The pilot department is a shop window. It has to visibly go well so that others want to follow rather than have to.",
          },
          {
            title: "Script before workshop",
            description:
              "Analyse the entire file server before any decision is made. Rule-based recommendations per file, decisions per folder – by the business unit, not by us.",
          },
          {
            title: "Ways of working before best practice",
            description:
              "First understand how the customer works with partners, agencies and suppliers. Then set the rules. Overly strict rules do not lead to more security, but to workarounds.",
          },
          {
            title: "Licence before commitment",
            description:
              "Don't promise anything the licence can't do automatically. Retention and deletion rules per folder are only possible manually or via workarounds with E3.",
          },
          {
            title: "Governance in stages",
            description:
              "Minimum baseline right away – group permissions, MFA, versioning, offboarding. Everything else with status “deferred” and a concrete trigger.",
          },
          {
            title: "Space on the agent machine",
            description:
              "Free space on the working folder's drive larger than the largest task; split large folders into subfolder tasks; one large task at a time.",
          },
          {
            title: "Plan for support, don't hope",
            description:
              "Weekly sessions, short posts, fast help in the first six weeks – as a fixed, budgeted part of the project.",
          },
        ],
      },

      { type: "subheading", text: "Checklist for the next switch" },
      {
        type: "bullets",
        items: [
          "Pilot departments selected – by willingness, not by size",
          "File server analysed with a script (path, type, size, age, path length, temporary files)",
          "Folder list to the business unit: target, migration rule, age limit, retention period per folder",
          "Ways of working with externals captured, sharing rules aligned to them",
          "Licence scope for retention and deletion clarified, approach defined",
          "Governance building blocks given a status: immediate, documented, deferred",
          "Agent machine with sufficient free space, tasks sized accordingly",
          "Hidden files filtered, path lengths cleaned up in advance",
          "Feedback sessions and short posts planned for the first six weeks",
        ],
      },
      {
        type: "paragraph",
        text: "**Planning the move from network drives to SharePoint?** We support mid-sized companies from analysing the file server through the migration to the rollout in the departments – with as much governance as necessary and as little bureaucracy as possible. Get in touch for a no-obligation initial consultation.",
      },
    ],

    faq: [
      {
        question: "Why not migrate the entire file server at once?",
        answer:
          "Because then there is nobody to show the others that it works. We deliberately start with departments that are open to the new system: they show their colleagues in day-to-day work that it makes their jobs easier – turning “Do we have to do this too?” into “When is it our turn?”. Bringing people along matters more than the technical implementation itself. And governance mistakes can be corrected with two departments, but not with twelve.",
      },
      {
        question: "Is Migration Manager enough, or do you need a commercial tool?",
        answer:
          "For file servers to SharePoint, it is enough in most cases. Its limits lie in the local cache and in usability; both can be compensated for with planning. Commercial tools pay off with many sources, complex permissions or tenant-to-tenant scenarios.",
      },
      {
        question: "How long does a project like this take?",
        answer:
          "For two departments and around 300 to 400 GB: roughly six to eight weeks from the analysis to the end of the intensive support phase. This assumes sound planning, permissions and access secured in good time, avoiding the mistakes described in this article, and good, fast collaboration with the customer on alignment and decisions. If you know neither the customer nor this kind of migration yet, plan for around twelve weeks instead. The actual data transfer takes only a few nights of that.",
      },
      {
        question: "What happens to the files that were not migrated?",
        answer:
          "They stay on the file server, which continues to run read-only for a transition period. How long is up to the customer – and the period can be generous; six to twelve months may be too short. Decision-makers need to feel confident leaving a folder behind when they are 90 percent sure it is no longer needed. If shutdown is imminent, the remaining 10 percent risk feels too high, and in the end almost everything gets migrated after all. The feeling of “we still have it if we need it” is therefore an important part of cleaning up.",
      },
    ],

    sources: [
      {
        title: "Venkatesh, Morris, Davis & Davis (2003): User Acceptance of Information Technology – Toward a Unified View (MIS Quarterly, 27(3), 425–478)",
        url: "https://doi.org/10.2307/30036540",
      },
      {
        title: "Rogers (2003): Diffusion of Innovations, 5th edition (Free Press, New York)",
      },
      {
        title: "Kotter (1995): Leading Change – Why Transformation Efforts Fail (Harvard Business Review, 73(2), 59–67)",
      },
      {
        title: "Sweeten, Sillence & Neave (2018): Digital Hoarding Behaviours – Underlying Motivations and Potential Negative Consequences (Computers in Human Behavior, 85, 54–60)",
        url: "https://doi.org/10.1016/j.chb.2018.03.031",
      },
      {
        title: "Adams & Sasse (1999): Users Are Not the Enemy (Communications of the ACM, 42(12), 40–46)",
        url: "https://doi.org/10.1145/322796.322806",
      },
      {
        title: "Beautement, Sasse & Wonham (2008): The Compliance Budget – Managing Security Behaviour in Organisations (NSPW ’08, ACM, 47–58)",
        url: "https://doi.org/10.1145/1595676.1595684",
      },
      {
        title: "Haag & Eckhardt (2017): Shadow IT (Business & Information Systems Engineering, 59(6), 469–473)",
        url: "https://doi.org/10.1007/s12599-017-0497-x",
      },
      {
        title: "Microsoft Learn: Microsoft Purview Service Description – Data Lifecycle Management and Records Management (accessed 30 Nov 2026)",
        url: "https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description",
      },
      {
        title: "Microsoft Learn: Troubleshoot Migration Manager (accessed 30 Nov 2026)",
        url: "https://learn.microsoft.com/en-ie/sharepointmigration/mm-troubleshoot",
      },
      {
        title: "Microsoft Learn: Bulk Upload Tasks into Migration Manager Using a CSV or JSON File (accessed 30 Nov 2026)",
        url: "https://learn.microsoft.com/en-us/sharepointmigration/mm-bulk-upload-format-csv-json",
      },
      {
        title: "Microsoft Learn: Create and Apply Retention Labels",
        url: "https://learn.microsoft.com/en-us/purview/create-apply-retention-labels",
      },
      {
        title: "Microsoft Learn: Learn about Retention Policies and Retention Labels",
        url: "https://learn.microsoft.com/en-us/purview/retention",
      },
    ],

    relatedServicePath: "services/strategy",
    keywords: [
      "file server migration",
      "SharePoint migration",
      "SharePoint Online",
      "Microsoft Migration Manager",
      "Microsoft 365 governance",
      "Microsoft Purview",
      "retention policies",
      "Microsoft 365 E3",
      "external sharing",
      "change management",
      "mid-sized companies",
    ],
    metaTitle: "From file server to SharePoint: Lessons learned from a mid-sized company | smiit",
    metaDescription:
      "Lessons from a file server migration to SharePoint Online: pilot departments, script-based analysis, pragmatic governance, E3 licence limits for retention and Migration Manager hurdles.",
  },
}

export default fileserverSharepoint
