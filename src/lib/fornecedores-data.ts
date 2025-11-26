
import { Shirt, Footprints, Watch, Phone, Package, SprayCan, Beaker, Truck, ShoppingCart } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import placeholderImages from '@/app/lib/placeholder-images.json';

export type Fornecedor = {
    nome: string;
    link: string;
    avatarUrl: string;
};

export const iconMap = {
    Moda: Shirt,
    Calcados: Footprints,
    Relogios: Watch,
    Eletronicos: Phone,
    Importados: Package,
    Perfumes: SprayCan,
    Minoxidil: Beaker,
    Pods: ShoppingCart, // Using a more generic icon
    Freteiros: Truck,
    Copos: ShoppingCart, // Using a more generic icon
    Default: Package,
};

export type CategoriaFornecedores = {
    categoria: string;
    icon: keyof typeof iconMap;
    fornecedores: Fornecedor[];
};


const categorias: CategoriaFornecedores[] = [
    {
        categoria: "Moda Masculina",
        icon: "Moda",
        fornecedores: [
            { nome: "GF Atacado", link: "https://api.whatsapp.com/send?phone=5511952806950", avatarUrl: placeholderImages.fornecedores.gf },
            { nome: "Miami Direto", link: "https://api.whatsapp.com/send?phone=5511952806950", avatarUrl: placeholderImages.fornecedores.miami },
            { nome: "Atacado SG", link: "https://api.whatsapp.com/send?phone=5511954692853", avatarUrl: placeholderImages.fornecedores.sg },
            { nome: "Alvez Imports", link: "https://api.whatsapp.com/send?phone=553180168953", avatarUrl: placeholderImages.fornecedores.alvez },
            { nome: "BR Nation Store", link: "https://linktr.ee/brnationstoremg", avatarUrl: placeholderImages.fornecedores.brnation },
            { nome: "SS Confecções", link: "https://instabio.cc/Grupossconfeccoes", avatarUrl: placeholderImages.fornecedores.ss },
            { nome: "Out In Store", link: "https://chat.whatsapp.com/lNeXLd6YpxTCLshGNEW7pq", avatarUrl: placeholderImages.fornecedores.outin },
            { nome: "Água Viva", link: "https://instabio.cc/aguavivacamisaria", avatarUrl: placeholderImages.fornecedores.aguaviva },
            { nome: "Atacado Barato", link: "https://chat.whatsapp.com/D2yLpY8kep4AkqWxYxKIRG", avatarUrl: placeholderImages.fornecedores.barato },
            { nome: "Galeria do Surf", link: "https://api.whatsapp.com/send?phone=5511963492784", avatarUrl: placeholderImages.fornecedores.surf },
            { nome: "Gui Modas", link: "https://api.whatsapp.com/send?phone=5511965296324&text&app_absent=0", avatarUrl: placeholderImages.fornecedores.gui },
            { nome: "DN Imports", link: "https://api.whatsapp.com/send?phone=5511977261498", avatarUrl: placeholderImages.fornecedores.dn },
            { nome: "Império", link: "https://api.whatsapp.com/send?phone=5511973272107", avatarUrl: placeholderImages.fornecedores.imperio },
            { nome: "Luck Sai", link: "https://api.whatsapp.com/send?phone=5511977261498", avatarUrl: placeholderImages.fornecedores.luck },
            { nome: "Vila Marcas", link: "https://api.whatsapp.com/send?phone=554784094599", avatarUrl: placeholderImages.fornecedores.vila },
            { nome: "MP Atacado", link: "https://api.whatsapp.com/send?phone=554784094599", avatarUrl: placeholderImages.fornecedores.mp },
        ]
    },
    {
        categoria: "Calçados",
        icon: "Calcados",
        fornecedores: [
            { nome: "FOC Calçados", link: "https://api.whatsapp.com/send?phone=5537991970294", avatarUrl: placeholderImages.fornecedores.foc },
            { nome: "Dallas Fashion", link: "https://instabio.cc/3042915uV6n2Y", avatarUrl: placeholderImages.fornecedores.dallas },
            { nome: "30 Shoes", link: "https://chat.whatsapp.com/lNeXLd6YpxTCLshGNEW7pq", avatarUrl: placeholderImages.fornecedores['30shoes'] },
            { nome: "Wilson Atacado", link: "https://api.whatsapp.com/send?phone=5511985951795", avatarUrl: placeholderImages.fornecedores.wilson },
            { nome: "Maaju Calçados", link: "https://linktr.ee/maaju_calcados", avatarUrl: placeholderImages.fornecedores.maaju },
            { nome: "Avacy Calçados", link: "https://linktr.ee/avacycalcados", avatarUrl: placeholderImages.fornecedores.avacy },
            { nome: "Clovis Oficial", link: "https://linktr.ee/Clovis.oficial", avatarUrl: placeholderImages.fornecedores.clovis },
            { nome: "Alex BR", link: "https://api.whatsapp.com/send/?phone=5511987120182&text&type=phone_number&app_absent=0", avatarUrl: placeholderImages.fornecedores.alexbr },
        ]
    },
    {
        categoria: "Relógios",
        icon: "Relogios",
        fornecedores: [
            { nome: "Relógios Goiânia", link: "https://api.whatsapp.com/send/?phone=5562993935073&text&type=phone_number&app_absent=0", avatarUrl: placeholderImages.fornecedores.relogiosgo },
            { nome: "Relógios Premium", link: "https://api.whatsapp.com/send/?phone=5567996627138&text&type=phone_number&app_absent=0", avatarUrl: placeholderImages.fornecedores.relogiospre },
            { nome: "Império Relógios", link: "https://api.whatsapp.com/send/?phone=5567996627138&text&type=phone_number&app_absent=0", avatarUrl: placeholderImages.fornecedores.imperiorel },
        ]
    },
    {
        categoria: "Importados",
        icon: "Importados",
        fornecedores: [
            { nome: "Forn. Paraguai", link: "https://api.whatsapp.com/send?phone=595991778866&text=", avatarUrl: placeholderImages.fornecedores.paraguai },
            { nome: "PJ Store", link: "https://api.whatsapp.com/send?phone=5567992349466", avatarUrl: placeholderImages.fornecedores.pjstoreimp },
        ]
    },
    {
        categoria: "Perfumes",
        icon: "Perfumes",
        fornecedores: [
            { nome: "Guimarães", link: "https://api.whatsapp.com/send/?phone=5565993593458&text&type=phone_number&app_absent=0", avatarUrl: placeholderImages.fornecedores.guimaraes },
            { nome: "Atacado", link: "https://api.whatsapp.com/send/?phone=5567996903202&text&type=phone_number&app_absent=0", avatarUrl: placeholderImages.fornecedores.perfatacado },
            { nome: "Barbara", link: "https://api.whatsapp.com/send/?phone=5567982192491&text&type=phone_number&app_absent=0", avatarUrl: placeholderImages.fornecedores.barbara },
            { nome: "Pris Brand", link: "https://api.whatsapp.com/send?phone=5511981774328", avatarUrl: placeholderImages.fornecedores.pris },
            { nome: "Rei Davi Brand", link: "https://api.whatsapp.com/send?phone=5511981383930", avatarUrl: placeholderImages.fornecedores.reidavi },
            { nome: "Brand Collection", link: "https://api.whatsapp.com/send?phone=5511973902060", avatarUrl: placeholderImages.fornecedores.brandcoll },
            { nome: "Grasse", link: "https://linktr.ee/Parfumgrasse", avatarUrl: placeholderImages.fornecedores.grasse },
            { nome: "Perfume Shop", link: "https://api.whatsapp.com/message/6Y6PYTLCLWTIA1", avatarUrl: placeholderImages.fornecedores.perfshop },
            { nome: "Andreia Brand", link: "https://api.whatsapp.com/send?phone=5511957914895", avatarUrl: placeholderImages.fornecedores.andreia },
            { nome: "Natali Lopes", link: "https://api.whatsapp.com/send?phone=5511933325712", avatarUrl: placeholderImages.fornecedores.natali },
            { nome: "Bim Distribuidora", link: "https://api.whatsapp.com/send?phone=5511964971917", avatarUrl: placeholderImages.fornecedores.bim },
            { nome: "Flowers.bhz", link: "https://api.whatsapp.com/send?phone=553196691196", avatarUrl: placeholderImages.fornecedores.flowers },
            { nome: "Box 1987", link: "https://api.whatsapp.com/send?phone=5519994627534", avatarUrl: placeholderImages.fornecedores.box1987 },
            { nome: "Estação Perfumes", link: "https://api.whatsapp.com/send?phone=5521997270256", avatarUrl: placeholderImages.fornecedores.estacao },
            { nome: "Mylla Goes", link: "https://api.whatsapp.com/send?phone=5521972866456", avatarUrl: placeholderImages.fornecedores.mylla },
            { nome: "MP Imports", link: "https://api.whatsapp.com/send?phone=554498111082", avatarUrl: placeholderImages.fornecedores.mpimports },
            { nome: "Kassem", link: "https://api.whatsapp.com/send?phone=5511999984898", avatarUrl: placeholderImages.fornecedores.kassem },
        ]
    },
    {
        categoria: "Perfumes 2",
        icon: "Perfumes",
        fornecedores: [
            { nome: "Miniaturas", link: "https://example.com/", avatarUrl: placeholderImages.fornecedores.mini1 },
            { nome: "Miniaturas 2", link: "https://example.com/", avatarUrl: placeholderImages.fornecedores.mini2 },
            { nome: "Brand Michelle", link: "https://api.whatsapp.com/send?phone=5511946655605", avatarUrl: placeholderImages.fornecedores.michelle },
            { nome: "Michelle SP", link: "https://api.whatsapp.com/send?phone=5511946655605", avatarUrl: placeholderImages.fornecedores.michellesp },
            { nome: "Forn. Lara", link: "https://api.whatsapp.com/send?phone=5511984586758", avatarUrl: placeholderImages.fornecedores.lara },
            { nome: "Forn. Fortaleza", link: "https://api.whatsapp.com/send?phone=558594139970", avatarUrl: placeholderImages.fornecedores.fortaleza },
            { nome: "Fornecedor SP", link: "https://api.whatsapp.com/send?phone=5511973902060", avatarUrl: placeholderImages.fornecedores.fornsp },
            { nome: "Acqua Yasmim", link: "https://api.whatsapp.com/send?phone=5561998793131", avatarUrl: placeholderImages.fornecedores.yasmim },
            { nome: "Fornecedor SP 3", link: "https://api.whatsapp.com/send?phone=5511982545165", avatarUrl: placeholderImages.fornecedores.fornsp3 },
            { nome: "Dream Collection", link: "https://api.whatsapp.com/send?phone=556296619184", avatarUrl: placeholderImages.fornecedores.dream },
            { nome: "Scandalo", link: "https://api.whatsapp.com/send/?phone=5562985364654&text&type=phone_number&app_absent=0", avatarUrl: placeholderImages.fornecedores.scandalo },
            { nome: "Atacado Parfum Nordeste", link: "https://api.whatsapp.com/send?phone=5598983232415", avatarUrl: placeholderImages.fornecedores.nordeste },
        ]
    },
    {
        categoria: "Perfumes 3",
        icon: "Perfumes",
        fornecedores: [
            { nome: "Missha", link: "https://api.whatsapp.com/send/?phone=5567991247421&text&type=phone_number&app_absent=0", avatarUrl: placeholderImages.fornecedores.missha },
            { nome: "KM Perfumaria", link: "https://api.whatsapp.com/send?phone=5511982545165", avatarUrl: placeholderImages.fornecedores.km },
            { nome: "273", link: "https://api.whatsapp.com/send/?phone=5567999593100&text&type=phone_number&app_absent=0", avatarUrl: placeholderImages.fornecedores['273'] },
            { nome: "Atacado Import.", link: "https://linktr.ee/atacado_dos_importados", avatarUrl: placeholderImages.fornecedores.atacadoimp },
            { nome: "PJ Store", link: "https://api.whatsapp.com/send?phone=5567992349466", avatarUrl: placeholderImages.fornecedores.pjstoreperf },
            { nome: "Casa Sandra", link: "https://api.whatsapp.com/send?phone=5567984116160", avatarUrl: placeholderImages.fornecedores.sandra },
            { nome: "Dorivas", link: "https://api.whatsapp.com/send?phone=5511980391965&text=", avatarUrl: placeholderImages.fornecedores.dorivasperf },
            { nome: "Marcelo Shop", link: "https://api.whatsapp.com/send?phone=5567992788159", avatarUrl: placeholderImages.fornecedores.marceloperf },
        ]
    },
    {
        categoria: "Celulares & Eletrônicos",
        icon: "Eletronicos",
        fornecedores: [
            { nome: "Marcelo Imports", link: "https://api.whatsapp.com/send?phone=5567996058345", avatarUrl: placeholderImages.fornecedores.marceloimp },
            { nome: "Dorivas", link: "https://api.whatsapp.com/send?phone=5511980391965&text=", avatarUrl: placeholderImages.fornecedores.dorivascel },
            { nome: "Marcelo shop", link: "https://api.whatsapp.com/send?phone=5567992788159", avatarUrl: placeholderImages.fornecedores.marcelocel },
        ]
    },
    {
        categoria: "Celulares & Eletrônicos 2",
        icon: "Eletronicos",
        fornecedores: [
            { nome: "Atacado LG", link: "https://api.whatsapp.com/send?phone=595973709857", avatarUrl: placeholderImages.fornecedores.lg },
            { nome: "One Click", link: "https://api.whatsapp.com/send?phone=595992924436&text=", avatarUrl: placeholderImages.fornecedores.oneclick },
            { nome: "Cíntia Victoria", link: "https://api.whatsapp.com/send?phone=556684441209", avatarUrl: placeholderImages.fornecedores.cintia },
            { nome: "LG Imports", link: "https://api.whatsapp.com/send?phone=595986802034", avatarUrl: placeholderImages.fornecedores.lgimp },
            { nome: "Crash Games", link: "https://api.whatsapp.com/send?phone=595976623111&text=", avatarUrl: placeholderImages.fornecedores.crash },
            { nome: "Gustavo Atlântico", link: "https://api.whatsapp.com/send?phone=595974560962&text=", avatarUrl: placeholderImages.fornecedores.gustavo },
            { nome: "Natália Bestshop", link: "https://api.whatsapp.com/send?phone=595993267763&text=", avatarUrl: placeholderImages.fornecedores.natalia },
            { nome: "Karen Bestshop", link: "https://api.whatsapp.com/send?phone=595993267763&text=", avatarUrl: placeholderImages.fornecedores.karen },
            { nome: "Cypher Cell", link: "https://api.whatsapp.com/send?phone=556684441209", avatarUrl: placeholderImages.fornecedores.cypher },
            { nome: "Atacado Games", link: "https://api.whatsapp.com/send?phone=595985495979&text=", avatarUrl: placeholderImages.fornecedores.atacgames },
        ]
    },
    {
        categoria: "Copo Stanley e Outros",
        icon: "Copos",
        fornecedores: [
            { nome: "EME CENTER", link: "https://api.whatsapp.com/send?phone=595986527840&text=", avatarUrl: placeholderImages.fornecedores.eme },
            { nome: "AGUIA 02", link: "https://api.whatsapp.com/send?phone=595971847864&text=", avatarUrl: placeholderImages.fornecedores.aguia },
            { nome: "LEVEL CELL", link: "https://api.whatsapp.com/send/?phone=5511957943405&text&type=phone_number&app_absent=0", avatarUrl: placeholderImages.fornecedores.level },
        ]
    },
    {
        categoria: "Minoxidil",
        icon: "Minoxidil",
        fornecedores: [
            { nome: "KARLOS", link: "https://api.whatsapp.com/send?phone=5569993635351", avatarUrl: placeholderImages.fornecedores.karlosminox },
        ]
    },
    {
        categoria: "Pods",
        icon: "Pods",
        fornecedores: [
            { nome: "MOPE", link: "https://api.whatsapp.com/send?phone=595992139016", avatarUrl: placeholderImages.fornecedores.mope },
            { nome: "SHEIK DO VAPOR", link: "https://api.whatsapp.com/send?phone=5511993654780", avatarUrl: placeholderImages.fornecedores.sheik },
            { nome: "DISTRUIBUIDORA M3", link: "https://api.whatsapp.com/send?phone=5511965891773", avatarUrl: placeholderImages.fornecedores.m3 },
            { nome: "GENOVA", link: "https://api.whatsapp.com/send?1=pt_BR&phone=595995388585&text=Ol%C3%A1,%20estava%20olhando%20o%20site%20da%20empresa%20e%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es", avatarUrl: placeholderImages.fornecedores.genova },
            { nome: "CELL SHOP", link: "https://api.whatsapp.com/send/?phone=595994193150&text&type=phone_number&app_absent=0", avatarUrl: placeholderImages.fornecedores.cellshop },
            { nome: "PARADISE", link: "https://whatsfacil.com/25832d", avatarUrl: placeholderImages.fornecedores.paradise },
            { nome: "NATHY", link: "https://whatsfacil.com/56eac2", avatarUrl: placeholderImages.fornecedores.nathy },
        ]
    },
    {
        categoria: "Freteiros",
        icon: "Freteiros",
        fornecedores: [
            { nome: "Central 24 Horas", link: "https://api.whatsapp.com/send?phone=556799726423", avatarUrl: placeholderImages.fornecedores.central24 },
            { nome: "Randes Frete", link: "https://api.whatsapp.com/send?phone=556796505101", avatarUrl: placeholderImages.fornecedores.randes },
            { nome: "Usclopy", link: "https://api.whatsapp.com/send?phone=595984380535", avatarUrl: placeholderImages.fornecedores.usclopy },
            { nome: "Salomao Freteiro", link: "https://api.whatsapp.com/send?phone=59567991648498&text=", avatarUrl: placeholderImages.fornecedores.salomao },
            { nome: "Heliton Freteiro", link: "https://api.whatsapp.com/send?phone=5567991864168", avatarUrl: placeholderImages.fornecedores.heliton },
            { nome: "Maria Frete", link: "https://api.whatsapp.com/send?phone=5567999851694", avatarUrl: placeholderImages.fornecedores.maria },
            { nome: "Nicolas Freteiro", link: "https://api.whatsapp.com/send?phone=5567991687250", avatarUrl: placeholderImages.fornecedores.nicolas },
            { nome: "Rhyan Modenez", link: "https://api.whatsapp.com/send?phone=5567999779341", avatarUrl: placeholderImages.fornecedores.rhyan },
            { nome: "Rodolpho", link: "https://api.whatsapp.com/send?phone=5535999451785", avatarUrl: placeholderImages.fornecedores.rodolpho },
            { nome: "Rose Frete COE a SP", link: "https://api.whatsapp.com/send?phone=5517997319490", avatarUrl: placeholderImages.fornecedores.rose },
            { nome: "Bruno Brasil", link: "https://api.whatsapp.com/send?phone=5567991648498", avatarUrl: placeholderImages.fornecedores.bruno },
            { nome: "Karlos Goes", link: "https://api.whatsapp.com/send?phone=5569993635351", avatarUrl: placeholderImages.fornecedores.karlos },
        ]
    }
];

// Limpa e normaliza os dados
categorias.forEach(categoria => {
    // Garante que cada categoria tenha um ícone, usando Default se não encontrar
    if (!iconMap[categoria.icon]) {
        categoria.icon = 'Default';
    }
});

export const fornecedoresPorCategoria = categorias;
