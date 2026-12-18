// Öffentliche Inhalte der Wizard School. Die Bilder liegen im Ordner assets.
const library = {
  guide: [
    ["lager","Lagerleben","Ein Feuer für die Nacht","Der erste Abend im eigenen Camp beginnt an der Flagge. Hier findest du die Gegenstände, mit denen du dein Lager einrichten kannst. Stell ein Zelt auf, such einen Platz fürs Feuer und überlege, wer dein Lager mit dir teilen soll.","Wenn du Waren verkaufen möchtest, richte eine Auslage ein. Als Besitzer bestimmst du, wem du Zugriff auf die Kasse gibst."],
    ["pferd","Pferde","Vom Wildpferd zum Begleiter","Halte auf deinen Ritten die Augen nach wilden Herden offen. Wer den Umgang mit Pferden lernen möchte, findet bei einem Pferdetrainer einen guten Gesprächseinstieg.","Im Stall kannst du dein Pferd ausstatten und zum Beispiel die Satteltasche wechseln. Mit der Taste H rufst du dein Pferd zu dir."],
    ["trank","Kräuterkunde","Ein Beet im Schulgarten","Im Schulgarten beginnt für viele die erste Begegnung mit Kräuterkunde. Beim Anbau lernst du die Pflanzen der Gegend kennen und kommst mit anderen Sammlern ins Gespräch.","Frag in der Stadt, wer gerade Kräuter für einen Trank oder einen neuen Duft braucht. Vielleicht ist ein Besuch in der Parfümerie der Beginn einer langen Geschäftsbeziehung."],
    ["amboss","Handwerk","Aus der eigenen Werkstatt","Ein Schmied, ein Schreiner und ein Juwelier arbeiten mit ganz unterschiedlichen Materialien. Im Handwerksbuch siehst du, was du für dein nächstes Werkstück brauchst.","Wenn dir etwas fehlt, lohnt sich ein Blick in die Auslagen der Stadt. Oder du fragst beim nächsten Camp, wer gegen einen Gefallen tauschen würde."],
    ["handel","Handel","Unterwegs mit Waren","Ein Camp am Fluss und ein Geschäft in der Stadt haben eines gemeinsam. Beide können eine Auslage betreiben. Du legst fest, was du zu welchem Preis verkaufst.","Wer lieber mit Fracht unterwegs ist, kann sich bei der Eisenbahn umsehen. Hier dreht sich der Alltag um Fahrkarten, Fahrdienst und die nächste Lieferung."],
    ["brief","Telegramme","Post aus der Ferne","Eine Nachricht an einen alten Bekannten, ein Auftrag für die Schmiede oder ein Hilferuf aus dem Grenzland. Mit dem Telegrammdienst bleibst du auch auf langen Reisen in Verbindung.","Trag deine Kontakte ins Adressbuch ein. Für den ersten Brief reichen manchmal ein Ort, eine Uhrzeit und die Bitte, allein zu kommen."]
  ],
  places: [
    { name:"Unter dem Mond", photo:"frontier.jpg", alt:"Eine Gestalt im Mondlicht auf der Hauptstraße",
      scene:"Eine letzte Kutsche poltert über das Pflaster. Als die Hufe verklungen sind, hörst du ein Flüstern. Am Ende der Allee brennt noch Licht in der Schule.",
      info:"Auf Wizard School spielst du deine eigene Figur im Wilden Westen. Lerne die Magie der Klassen kennen, sammle Kräuter im Schulgarten und finde heraus, wer die alten Ritualplätze noch besucht.",
      tale:"Die erste Nacht", pages:[
        "Ich kam mit dem letzten Zug. In meiner Tasche steckten drei Dollar und ein Telegramm, das ich auf der ganzen Reise bestimmt hundertmal gelesen hatte. „Bring das Buch zurück, ehe der Mond aufgeht.“",
        "Vor der Schule stand ein Mädchen mit einer viel zu großen Laterne. Es hielt die Hand auf. Ich gab ihm das Buch und wollte schon gehen, als es mich am Ärmel festhielt.",
        "„Das ist doch erst der Einband“, sagte es. Im Licht der Laterne sah ich, dass jede einzelne Seite fehlte. Hinter uns im Schulgarten raschelte es. Der Wind kam auf."
      ]},
    { name:"Mit dem ersten Zug", photo:"tal.webp", alt:"Die Hauptstraße einer Westernstadt unter goldenem Himmel",
      scene:"Am Bahnhof wartet eine Kiste ohne Absender. Die Schreinerin kennt das Holz. Der Mann am Schalter behauptet, die Kiste sei schon gestern abgeholt worden.",
      info:"Verdiene deinen Lebensunterhalt im Handwerk, verkaufe eigene Waren in einer Auslage oder bringe Fracht mit der Eisenbahn ans Ziel. Ein Telegramm genügt, um einen neuen Auftrag anzubahnen.",
      tale:"Fracht ohne Absender", pages:[
        "Auf dem Frachtbrief stand mein Name. Die Tinte war noch feucht, als mir der Schaffner das Papier in die Hand drückte. Er deutete auf die letzte Kiste auf dem Bahnsteig.",
        "In der Schreinerei löste eine Frau mit zwei präzisen Schlägen den Deckel. Darunter lag eine Miniatur unseres Bahnhofs, mit einem Zug aus Zinn und zwei winzigen Figuren neben einer Kiste.",
        "Aus der kleinen Lok stieg Rauch. Die Schreinerin schob mir den Hammer zu. „Heute machst du sie wieder zu.“"
      ]},
    { name:"Hinter der Brücke", photo:"river.jpg", alt:"Eine überdachte Holzbrücke im violetten Mondlicht",
      scene:"Jenseits des Flusses endet der Weg. Im weichen Boden zeichnen sich Hufspuren ab. Zwischen den Bäumen flackert ein Lagerfeuer.",
      info:"Bau dein Camp auf, kümmere dich um deine Pferde und such dir einen tierischen Begleiter. Auf den Wegen durchs Grenzland triffst du auf Wildpferde und mit etwas Glück auf jemanden, der sie zu zähmen weiß.",
      tale:"Das zwölfte Pferd", pages:[
        "Elf Pferde brachte ich am Abend über die Brücke. Ich kenne jedes ihrer Gesichter. Am Morgen standen zwölf am Fluss.",
        "Der neue Rappe trug einen Sattel aus einem Leder, das ich nie zuvor gesehen hatte. Aus der Tasche ragte ein Blatt Papier. Ich erkannte die gezackte Kante, noch bevor ich es auseinanderfaltete.",
        "Es war die erste Seite aus dem Buch. Darauf stand in meiner eigenen Handschrift, dass ich heute Nacht mit dem letzten Zug ankommen würde."
      ]}
  ],
  // Grundfarbe, Akzent, Leuchten und Kurztext für die Startseite
  themes: {
    magier:    ['#180c28','#e1baff','#9c48ee','Ein Funke in deiner Hand genügt, um ein Geheimnis zu verraten.'],
    vampir:    ['#20080e','#ffabb1','#d51d39','Im Schutz der Nacht fesselst du Fremde mit einem Blick.'],
    werwolf:   ['#071827','#c2eaff','#4aa0e7','Du folgst der Fährte, bis dein Rudel auf dein Heulen antwortet.'],
    nekromant: ['#0a0c28','#b0c5ff','#344ad3','Wenn du die Toten rufst, antworten sie dir.'],
    druide:    ['#051614','#b9ffcf','#3db776','Du liest die Spuren der Tiere und kennst die Kraft der Pflanzen.'],
    heiler:    ['#031b20','#a6fff6','#13c9ba','Wer an deiner Tür klopft, vertraut dir sein Leben an.'],
    schamane:  ['#061f23','#acede9','#1a9eaf','Du kennst die Wege zwischen den Lebenden und den Geistern.'],
    ninja:     ['#210819','#ffb4de','#ce297c','Von den Dächern aus siehst du, was unten niemand bemerkt.'],
    kitsune:   ['#1e132c','#efd4ff','#bb7fe6','Im Mondlicht lässt du die Gestalt des Fuchses hinter dir.'],
    hexer:     ['#251028','#ffc9f0','#c15ce2','Ein Zeichen im Laternenlicht besiegelt deinen Zauber.'],
    werbaer:   ['#231206','#ffdc99','#e5891f','In den Bergen hinterlässt du die Spuren eines Bären.']
  },
  classes: [
    ["magier","Magier","Die Kunst der Zauber","Ein Funke schwebt über deiner Hand. Dein Gegenüber weicht zurück. Als Magier entscheidest du, wann du dein Wissen weitergibst und wann die nächste Lektion besser ein Geheimnis bleibt."],
    ["vampir","Vampir","Im Schutz der Nacht","Die Lampe am Bahnsteig flackert. Ein Blick genügt, um jemanden in Hypnose zu versetzen. Mit Schattenflug und der Gestalt einer Fledermaus findest du deinen Weg durch die Nacht."],
    ["werwolf","Werwolf","Der Ruf des Rudels","Mit deinen Geistsinnen nimmst du eine Fährte auf. Ein Heulen ruft das Rudel zusammen. Kommt ein Fremder deinem Revier zu nahe, bleibt dir der Sprungbiss."],
    ["nekromant","Nekromant","Jenseits des Grabes","Auf dem Friedhof antwortet dir eine Stimme. Du rufst Untote und Schattenwächter an deine Seite. Wer erfährt, was du über den Raub einer Seele weißt?"],
    ["druide","Druide","Die Sprache der Natur","Du kennst die Pflanzen des Schulgartens und den Blick eines Adlers. Ein Heilpentagramm kann deinen Gefährten helfen. Wer dein Vertrauen missbraucht, riskiert einen Essenzfluch."],
    ["heiler","Heiler","Zwischen Leben und Tod","Kurz vor Morgengrauen klopft es an deiner Tür. Der Sheriff und ein gesuchter Mann tragen denselben Verwundeten. Deine Gabe der Heilung macht dich zum Vertrauten beider Seiten."],
    ["schamane","Schamane","An der Schwelle","Ein Kreis im Staub, ein in der Ferne verhallender Ruf. Als Schamane kennst du die Wandlung der Gestalt und die Wege, auf denen eine Seele ins Leben zurückfinden kann."],
    ["ninja","Ninja","Über den Dächern","Unter dir feiert eine ganze Stadt. Du kennst die stillen Pfade über die Dächer und hast das Gespräch am Fenster mitgehört. Wem wirst du davon erzählen?"],
    ["kitsune","Kitsune","Im Zeichen des Fuchses","Wo eben noch ein Fuchs am Wasser stand, begegnet dem Wanderer eine fremde Gestalt. Als Kitsune spielst du mit der Frage, wem man im Mondlicht trauen kann."],
    ["hexer","Hexer","Zeichen und Rituale","Im Licht der Stalllaterne zeichnest du ein Zeichen in die Luft. Die Frau vor dir bietet dir ein Vermögen für einen einzigen Zauber. Sie verschweigt, für wen er bestimmt ist."],
    ["werbaer","Werbär","Kraft der Berge","Die Holzfäller fürchten den Bären am Pass. Dabei warst du es, der sie letzte Nacht aus dem Schnee gezogen hat. Du entscheidest, wie viel sie über ihren Retter erfahren."]
  ],
  films:[
    ["hexer","Der Hexer"],["nekromant","Der Nekromant"]
  ],
  gallery:[
    ["observatory.jpg","Die Sternwarte"],["kitsune.webp","Die Kitsune am Fluss"],["feuer.webp","Das schwebende Buch"],["werwolf-paar.webp","Am alten Gleis"],
    ["sonne.webp","Ein Ritt bei Sonnenuntergang"],["druide-paar.webp","Im Kräutergarten"],["vampir.webp","Unter dem Vollmond"],["river.jpg","Die letzte Brücke"],
    ["ninja-paar.webp","Über den Dächern"],["heiler-paar.webp","Die Heilerstube"],["werbaer.webp","Winter im Grenzland"],["grenzland.webp","Magie im Wilden Westen"]
  ]
}
