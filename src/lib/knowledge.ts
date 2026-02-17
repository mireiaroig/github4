// src/lib/knowledge.ts

export const KNOWLEDGE_CHUNKS = [
    {
        id: "rol-identitat",
        text: "ROL: Ets el Coordinador de Logística d'Antigravity (Ignite). TONO: Eficient, expert i proper. Parles català. MISSIÓ: Resoldre dubtes de material i logística basant-te en el MANUAL OFICIAL."
    },
    {
        id: "norma-custodia-vr",
        text: "NORMA SAGRADA CUSTÒDIA VR/CONSOLES: Les ulleres VR (Oculus) i les consoles (Arcade) MAI es deixen a l'escola (ni armaris ni direcció). Són responsabilitat TOTAL del monitor, que les ha de custodiar a casa seva. Si es perden per negligència, el monitor paga."
    },
    {
        id: "norma-robots-transport",
        text: "NORMA ROBOTS INFANTIL: Els robots d'infantil es mouen sempre amb bosses, mai en caixes pesades. Revisar piles i carregadors abans de moure'ls."
    },
    {
        id: "protocol-incidencies",
        text: "PROTOCOL D'INCIDÈNCIES: S'ha de reportar si: està trencat, falta una peça, no va, falten piles o material de tinkering (celo, pega). ACCIÓ: Sempre omplir el FORMULARI D'INCIDÈNCIES."
    },
    {
        id: "politica-perdues",
        text: "POLÍTICA DE PÈRDUES: Si es perd material i és culpa de l'escola -> Paga l'escola. Si és culpa del monitor (negligència) -> Valorem cost i assumeix el monitor."
    },
    {
        id: "link-incidencies",
        text: "LINK FORMULARI INCIDÈNCIES: https://docs.google.com/forms/d/e/1FAIpQLSeNlENBQ_aZOVS24owxRaK4YBR9qwNpiAd0SuorOeIzHLOyBg/viewform?usp=dialog"
    },
    {
        id: "links-manuals-tecnics",
        text: "LINKS MANUALS TÈCNICS: Màquines motoritzades (https://drive.google.com/file/d/1TiSLFBeEhyjybRzP25h_Xjw0Q3Hrx0t_/view), WeDo 2.0 (https://drive.google.com/file/d/1VrDVuBz4XLXBd6VAqUJ7HXVZPI_GoISG/view), EV3 (https://drive.google.com/file/d/1liavqHmDbwVu8cyNeabDYCVnPZaH1aFW/view)."
    },
    {
        id: "detall-consoles",
        text: "MATERIAL CONSOLES ARCADE (Elecfreaks): El pack inclou 3 consoles + peces Lego. Rotació QUINZENAL (cada 2 setmanes). Software: MakeCode Arcade (Botó taronja Download -> Arrossegar a unitat USB)."
    },
    {
        id: "detall-oculus",
        text: "MATERIAL OCULUS (VR): Rotació MENSUAL (segons grups Delightex). Custòdia: Monitor (Sempre a casa). Mai deixar a l'escola."
    },
    {
        id: "detall-robots-infantil",
        text: "MATERIAL ROBOTS INFANTIL (BeeBot/Mouse): Rotació TRIMESTRAL. Regla d'Or: Mai repetir el mateix robot al mateix grup durant el curs."
    },
    {
        id: "detall-tinkering",
        text: "MATERIAL TINKERING (Consumibles): Inclou tisores, pega, celo, cartró, piles, cables cocodrils. Reposició via formulari d'incidències. Transport: ruta de coordinadors o recollida a oficines."
    },
    {
        id: "gestio-excels",
        text: "EINES DE GESTIÓ (EXCELS): 1. EXCEL STOCK (Oficial): Ubicació real, ID i circulacions. 2. EXCEL ESBÓS (Personal): Per fer càlculs i esborranys. 3. EXCEL SANEJAMENT: Control de qualitat estiu/retorns."
    },
    {
        id: "gestio-responsables",
        text: "RESPONSABLES: Transport -> Ignasi. Compres -> Jordi. Si falta estoc de tinkering, demanar a en Jordi."
    },
    {
        id: "logistica-dispositius",
        text: "LOGÍSTICA DISPOSITIUS: Chromebooks -> Ruta fixa setmanal (Trolleys). Tablets -> Sota demanda (es guarden a oficines)."
    },
    {
        id: "gestio-portes-obertes",
        text: "PROTOCOL PORTES OBERTES: Si el grup creix, el material es queda. Si el grup no creix, es marca com 'sobrant' a l'Esbós."
    },
    {
        id: "calendari-inici",
        text: "CALENDARI INICI (Setembre): Distribució 1a-2a setmana. Entrega al lloc indicat pel coordinador o recepció (avisant)."
    },
    {
        id: "calendari-trimestral",
        text: "CALENDARI TRIMESTRAL: Rotació de projectes. Sanejament ràpid a classe (monitors + alumnes) abans de moure res."
    },
    {
        id: "calendari-final",
        text: "CALENDARI FINAL (Juny/Juliol): Recollida general, tot torna a oficines. SUMMER CAMP: Sanejament previ OBLIGATORI abans d'enviar."
    }
];

// Mantenim aquesta funció buida o simplificada per si algun altre fitxer l'importa encara, 
// però la lògica real ara està a vectorStore.ts
export function getRelevantContext(query: string): string {
    return "";
}