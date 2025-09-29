
import { Shirt, Footprints, Watch, Phone, Package, SprayCan, Beaker, Truck, ShoppingCart } from "lucide-react";
import type { LucideIcon } from "lucide-react";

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
            { nome: "GF Atacado", link: "https://api.whatsapp.com/send?phone=5511952806950", avatarUrl: "https://picsum.photos/seed/gf/200" },
            { nome: "Miami Direto", link: "https://api.whatsapp.com/send?phone=5511952806950", avatarUrl: "https://picsum.photos/seed/miami/200" },
            { nome: "Atacado SG", link: "https://api.whatsapp.com/send?phone=5511954692853", avatarUrl: "https://picsum.photos/seed/sg/200" },
            { nome: "Alvez Imports", link: "https://api.whatsapp.com/send?phone=553180168953", avatarUrl: "https://picsum.photos/seed/alvez/200" },
            { nome: "BR Nation Store", link: "https://linktr.ee/brnationstoremg", avatarUrl: "https://picsum.photos/seed/brnation/200" },
            { nome: "SS Confecções", link: "https://instabio.cc/Grupossconfeccoes", avatarUrl: "https://picsum.photos/seed/ss/200" },
            { nome: "Out In Store", link: "https://chat.whatsapp.com/lNeXLd6YpxTCLshGNEW7pq", avatarUrl: "https://picsum.photos/seed/outin/200" },
            { nome: "Água Viva", link: "https://instabio.cc/aguavivacamisaria", avatarUrl: "https://picsum.photos/seed/aguaviva/200" },
            { nome: "Atacado Barato", link: "https://chat.whatsapp.com/D2yLpY8kep4AkqWxYxKIRG", avatarUrl: "https://picsum.photos/seed/barato/200" },
            { nome: "Galeria do Surf", link: "https://api.whatsapp.com/send?phone=5511963492784", avatarUrl: "https://picsum.photos/seed/surf/200" },
            { nome: "Gui Modas", link: "https://api.whatsapp.com/send?phone=5511965296324&text&app_absent=0", avatarUrl: "https://picsum.photos/seed/gui/200" },
            { nome: "DN Imports", link: "https://api.whatsapp.com/send?phone=5511977261498", avatarUrl: "https://picsum.photos/seed/dn/200" },
            { nome: "Império", link: "https://api.whatsapp.com/send?phone=5511973272107", avatarUrl: "https://picsum.photos/seed/imperio/200" },
            { nome: "Luck Sai", link: "https://api.whatsapp.com/send?phone=5511977261498", avatarUrl: "https://picsum.photos/seed/luck/200" },
            { nome: "Vila Marcas", link: "https://api.whatsapp.com/send?phone=554784094599", avatarUrl: "https://picsum.photos/seed/vila/200" },
            { nome: "MP Atacado", link: "https://api.whatsapp.com/send?phone=554784094599", avatarUrl: "https://picsum.photos/seed/mp/200" },
        ]
    },
    {
        categoria: "Calçados",
        icon: "Calcados",
        fornecedores: [
            { nome: "FOC Calçados", link: "https://api.whatsapp.com/send?phone=5537991970294", avatarUrl: "https://picsum.photos/seed/foc/200" },
            { nome: "Dallas Fashion", link: "https://instabio.cc/3042915uV6n2Y", avatarUrl: "https://picsum.photos/seed/dallas/200" },
            { nome: "30 Shoes", link: "https://chat.whatsapp.com/lNeXLd6YpxTCLshGNEW7pq", avatarUrl: "https://picsum.photos/seed/30shoes/200" },
            { nome: "Wilson Atacado", link: "https://api.whatsapp.com/send?phone=5511985951795", avatarUrl: "https://picsum.photos/seed/wilson/200" },
            { nome: "Maaju Calçados", link: "https://linktr.ee/maaju_calcados", avatarUrl: "https://picsum.photos/seed/maaju/200" },
            { nome: "Avacy Calçados", link: "https://linktr.ee/avacycalcados", avatarUrl: "https://picsum.photos/seed/avacy/200" },
            { nome: "Clovis Oficial", link: "https://linktr.ee/Clovis.oficial", avatarUrl: "https://picsum.photos/seed/clovis/200" },
            { nome: "Alex BR", link: "https://api.whatsapp.com/send/?phone=5511987120182&text&type=phone_number&app_absent=0", avatarUrl: "https://picsum.photos/seed/alexbr/200" },
        ]
    },
    {
        categoria: "Relógios",
        icon: "Relogios",
        fornecedores: [
            { nome: "Relógios Goiânia", link: "https://api.whatsapp.com/send/?phone=5562993935073&text&type=phone_number&app_absent=0", avatarUrl: "https://picsum.photos/seed/relogiosgo/200" },
            { nome: "Relógios Premium", link: "https://api.whatsapp.com/send/?phone=5567996627138&text&type=phone_number&app_absent=0", avatarUrl: "https://picsum.photos/seed/relogiospre/200" },
            { nome: "Império Relógios", link: "https://api.whatsapp.com/send/?phone=5567996627138&text&type=phone_number&app_absent=0", avatarUrl: "https://picsum.photos/seed/imperiorel/200" },
        ]
    },
    {
        categoria: "Importados",
        icon: "Importados",
        fornecedores: [
            { nome: "Forn. Paraguai", link: "https://api.whatsapp.com/send?phone=595991778866&text=", avatarUrl: "https://picsum.photos/seed/paraguai/200" },
            { nome: "PJ Store", link: "https://api.whatsapp.com/send?phone=5567992349466", avatarUrl: "https://picsum.photos/seed/pjstoreimp/200" },
        ]
    },
    {
        categoria: "Perfumes",
        icon: "Perfumes",
        fornecedores: [
            { nome: "Guimarães", link: "https://api.whatsapp.com/send/?phone=5565993593458&text&type=phone_number&app_absent=0", avatarUrl: "https://picsum.photos/seed/guimaraes/200" },
            { nome: "Atacado", link: "https://api.whatsapp.com/send/?phone=5567996903202&text&type=phone_number&app_absent=0", avatarUrl: "https://picsum.photos/seed/perfatacado/200" },
            { nome: "Barbara", link: "https://api.whatsapp.com/send/?phone=5567982192491&text&type=phone_number&app_absent=0", avatarUrl: "https://picsum.photos/seed/barbara/200" },
            { nome: "Pris Brand", link: "https://api.whatsapp.com/send?phone=5511981774328", avatarUrl: "https://picsum.photos/seed/pris/200" },
            { nome: "Rei Davi Brand", link: "https://api.whatsapp.com/send?phone=5511981383930", avatarUrl: "https://picsum.photos/seed/reidavi/200" },
            { nome: "Brand Collection", link: "https://api.whatsapp.com/send?phone=5511973902060", avatarUrl: "https://picsum.photos/seed/brandcoll/200" },
            { nome: "Grasse", link: "https://linktr.ee/Parfumgrasse", avatarUrl: "https://picsum.photos/seed/grasse/200" },
            { nome: "Perfume Shop", link: "https://api.whatsapp.com/message/6Y6PYTLCLWTIA1", avatarUrl: "https://picsum.photos/seed/perfshop/200" },
            { nome: "Andreia Brand", link: "https://api.whatsapp.com/send?phone=5511957914895", avatarUrl: "https://picsum.photos/seed/andreia/200" },
            { nome: "Natali Lopes", link: "https://api.whatsapp.com/send?phone=5511933325712", avatarUrl: "https://picsum.photos/seed/natali/200" },
            { nome: "Bim Distribuidora", link: "https://api.whatsapp.com/send?phone=5511964971917", avatarUrl: "https://picsum.photos/seed/bim/200" },
            { nome: "Flowers.bhz", link: "https://api.whatsapp.com/send?phone=553196691196", avatarUrl: "https://picsum.photos/seed/flowers/200" },
            { nome: "Box 1987", link: "https://api.whatsapp.com/send?phone=5519994627534", avatarUrl: "https://picsum.photos/seed/box1987/200" },
            { nome: "Estação Perfumes", link: "https://api.whatsapp.com/send?phone=5521997270256", avatarUrl: "https://picsum.photos/seed/estacao/200" },
            { nome: "Mylla Goes", link: "https://api.whatsapp.com/send?phone=5521972866456", avatarUrl: "https://picsum.photos/seed/mylla/200" },
            { nome: "MP Imports", link: "https://api.whatsapp.com/send?phone=554498111082", avatarUrl: "https://picsum.photos/seed/mpimports/200" },
            { nome: "Kassem", link: "https://api.whatsapp.com/send?phone=5511999984898", avatarUrl: "https://picsum.photos/seed/kassem/200" },
        ]
    },
    {
        categoria: "Perfumes 2",
        icon: "Perfumes",
        fornecedores: [
            { nome: "Miniaturas", link: "https://example.com/", avatarUrl: "https://picsum.photos/seed/mini1/200" },
            { nome: "Miniaturas 2", link: "https://example.com/", avatarUrl: "https://picsum.photos/seed/mini2/200" },
            { nome: "Brand Michelle", link: "https://api.whatsapp.com/send?phone=5511946655605", avatarUrl: "https://picsum.photos/seed/michelle/200" },
            { nome: "Michelle SP", link: "https://api.whatsapp.com/send?phone=5511946655605", avatarUrl: "https://picsum.photos/seed/michellesp/200" },
            { nome: "Forn. Lara", link: "https://api.whatsapp.com/send?phone=5511984586758", avatarUrl: "https://picsum.photos/seed/lara/200" },
            { nome: "Forn. Fortaleza", link: "https://api.whatsapp.com/send?phone=558594139970", avatarUrl: "https://picsum.photos/seed/fortaleza/200" },
            { nome: "Fornecedor SP", link: "https://api.whatsapp.com/send?phone=5511973902060", avatarUrl: "https://picsum.photos/seed/fornsp/200" },
            { nome: "Acqua Yasmim", link: "https://api.whatsapp.com/send?phone=5561998793131", avatarUrl: "https://picsum.photos/seed/yasmim/200" },
            { nome: "Fornecedor SP 3", link: "https://api.whatsapp.com/send?phone=5511982545165", avatarUrl: "https://picsum.photos/seed/fornsp3/200" },
            { nome: "Dream Collection", link: "https://api.whatsapp.com/send?phone=556296619184", avatarUrl: "https://picsum.photos/seed/dream/200" },
            { nome: "Scandalo", link: "https://api.whatsapp.com/send/?phone=5562985364654&text&type=phone_number&app_absent=0", avatarUrl: "https://picsum.photos/seed/scandalo/200" },
            { nome: "Atacado Parfum Nordeste", link: "https://api.whatsapp.com/send?phone=5598983232415", avatarUrl: "https://picsum.photos/seed/nordeste/200" },
        ]
    },
    {
        categoria: "Perfumes 3",
        icon: "Perfumes",
        fornecedores: [
            { nome: "Missha", link: "https://api.whatsapp.com/send/?phone=5567991247421&text&type=phone_number&app_absent=0", avatarUrl: "https://picsum.photos/seed/missha/200" },
            { nome: "KM Perfumaria", link: "https://api.whatsapp.com/send?phone=5511982545165", avatarUrl: "https://picsum.photos/seed/km/200" },
            { nome: "273", link: "https://api.whatsapp.com/send/?phone=5567999593100&text&type=phone_number&app_absent=0", avatarUrl: "https://picsum.photos/seed/273/200" },
            { nome: "Atacado Import.", link: "https://linktr.ee/atacado_dos_importados", avatarUrl: "https://picsum.photos/seed/atacadoimp/200" },
            { nome: "PJ Store", link: "https://api.whatsapp.com/send?phone=5567992349466", avatarUrl: "https://picsum.photos/seed/pjstoreperf/200" },
            { nome: "Casa Sandra", link: "https://api.whatsapp.com/send?phone=5567984116160", avatarUrl: "https://picsum.photos/seed/sandra/200" },
            { nome: "Dorivas", link: "https://api.whatsapp.com/send?phone=5511980391965&text=", avatarUrl: "https://picsum.photos/seed/dorivasperf/200" },
            { nome: "Marcelo Shop", link: "https://api.whatsapp.com/send?phone=5567992788159", avatarUrl: "https://picsum.photos/seed/marceloperf/200" },
        ]
    },
    {
        categoria: "Celulares & Eletrônicos",
        icon: "Eletronicos",
        fornecedores: [
            { nome: "Marcelo Imports", link: "https://api.whatsapp.com/send?phone=5567996058345", avatarUrl: "https://picsum.photos/seed/marceloimp/200" },
            { nome: "Dorivas", link: "https://api.whatsapp.com/send?phone=5511980391965&text=", avatarUrl: "https://picsum.photos/seed/dorivascel/200" },
            { nome: "Marcelo shop", link: "https://api.whatsapp.com/send?phone=5567992788159", avatarUrl: "https://picsum.photos/seed/marcelocel/200" },
        ]
    },
    {
        categoria: "Celulares & Eletrônicos 2",
        icon: "Eletronicos",
        fornecedores: [
            { nome: "Atacado LG", link: "https://api.whatsapp.com/send?phone=595973709857", avatarUrl: "https://picsum.photos/seed/lg/200" },
            { nome: "One Click", link: "https://api.whatsapp.com/send?phone=595992924436&text=", avatarUrl: "https://picsum.photos/seed/oneclick/200" },
            { nome: "Cíntia Victoria", link: "https://api.whatsapp.com/send?phone=556684441209", avatarUrl: "https://picsum.photos/seed/cintia/200" },
            { nome: "LG Imports", link: "https://api.whatsapp.com/send?phone=595986802034", avatarUrl: "https://picsum.photos/seed/lgimp/200" },
            { nome: "Crash Games", link: "https://api.whatsapp.com/send?phone=595976623111&text=", avatarUrl: "https://picsum.photos/seed/crash/200" },
            { nome: "Gustavo Atlântico", link: "https://api.whatsapp.com/send?phone=595974560962&text=", avatarUrl: "https://picsum.photos/seed/gustavo/200" },
            { nome: "Natália Bestshop", link: "https://api.whatsapp.com/send?phone=595993267763&text=", avatarUrl: "https://picsum.photos/seed/natalia/200" },
            { nome: "Karen Bestshop", link: "https://api.whatsapp.com/send?phone=595993267763&text=", avatarUrl: "https://picsum.photos/seed/karen/200" },
            { nome: "Cypher Cell", link: "https://api.whatsapp.com/send?phone=556684441209", avatarUrl: "https://picsum.photos/seed/cypher/200" },
            { nome: "Atacado Games", link: "https://api.whatsapp.com/send?phone=595985495979&text=", avatarUrl: "https://picsum.photos/seed/atacgames/200" },
        ]
    },
    {
        categoria: "Copo Stanley e Outros",
        icon: "Copos",
        fornecedores: [
            { nome: "EME CENTER", link: "https://api.whatsapp.com/send?phone=595986527840&text=", avatarUrl: "https://picsum.photos/seed/eme/200" },
            { nome: "AGUIA 02", link: "https://api.whatsapp.com/send?phone=595971847864&text=", avatarUrl: "https://picsum.photos/seed/aguia/200" },
            { nome: "LEVEL CELL", link: "https://api.whatsapp.com/send/?phone=5511957943405&text&type=phone_number&app_absent=0", avatarUrl: "https://picsum.photos/seed/level/200" },
        ]
    },
    {
        categoria: "Minoxidil",
        icon: "Minoxidil",
        fornecedores: [
            { nome: "KARLOS", link: "https://api.whatsapp.com/send?phone=5569993635351", avatarUrl: "https://picsum.photos/seed/karlosminox/200" },
        ]
    },
    {
        categoria: "Pods",
        icon: "Pods",
        fornecedores: [
            { nome: "MOPE", link: "https://api.whatsapp.com/send?phone=595992139016", avatarUrl: "https://picsum.photos/seed/mope/200" },
            { nome: "SHEIK DO VAPOR", link: "https://api.whatsapp.com/send?phone=5511993654780", avatarUrl: "https://picsum.photos/seed/sheik/200" },
            { nome: "DISTRUIBUIDORA M3", link: "https://api.whatsapp.com/send?phone=5511965891773", avatarUrl: "https://picsum.photos/seed/m3/200" },
            { nome: "GENOVA", link: "https://api.whatsapp.com/send?1=pt_BR&phone=595995388585&text=Ol%C3%A1,%20estava%20olhando%20o%20site%20da%20empresa%20e%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es", avatarUrl: "https://picsum.photos/seed/genova/200" },
            { nome: "CELL SHOP", link: "https://api.whatsapp.com/send/?phone=595994193150&text&type=phone_number&app_absent=0", avatarUrl: "https://picsum.photos/seed/cellshop/200" },
            { nome: "PARADISE", link: "https://whatsfacil.com/25832d", avatarUrl: "https://picsum.photos/seed/paradise/200" },
            { nome: "NATHY", link: "https://whatsfacil.com/56eac2", avatarUrl: "https://picsum.photos/seed/nathy/200" },
        ]
    },
    {
        categoria: "Freteiros",
        icon: "Freteiros",
        fornecedores: [
            { nome: "Central 24 Horas", link: "https://api.whatsapp.com/send?phone=556799726423", avatarUrl: "https://picsum.photos/seed/central24/200" },
            { nome: "Randes Frete", link: "https://api.whatsapp.com/send?phone=556796505101", avatarUrl: "https://picsum.photos/seed/randes/200" },
            { nome: "Usclopy", link: "https://api.whatsapp.com/send?phone=595984380535", avatarUrl: "https://picsum.photos/seed/usclopy/200" },
            { nome: "Salomao Freteiro", link: "https://api.whatsapp.com/send?phone=59567991648498&text=", avatarUrl: "https://picsum.photos/seed/salomao/200" },
            { nome: "Heliton Freteiro", link: "https://api.whatsapp.com/send?phone=5567991864168", avatarUrl: "https://picsum.photos/seed/heliton/200" },
            { nome: "Maria Frete", link: "https://api.whatsapp.com/send?phone=5567999851694", avatarUrl: "https://picsum.photos/seed/maria/200" },
            { nome: "Nicolas Freteiro", link: "https://api.whatsapp.com/send?phone=5567991687250", avatarUrl: "https://picsum.photos/seed/nicolas/200" },
            { nome: "Rhyan Modenez", link: "https://api.whatsapp.com/send?phone=5567999779341", avatarUrl: "https://picsum.photos/seed/rhyan/200" },
            { nome: "Rodolpho", link: "https://api.whatsapp.com/send?phone=5535999451785", avatarUrl: "https://picsum.photos/seed/rodolpho/200" },
            { nome: "Rose Frete COE a SP", link: "https://api.whatsapp.com/send?phone=5517997319490", avatarUrl: "https://picsum.photos/seed/rose/200" },
            { nome: "Bruno Brasil", link: "https://api.whatsapp.com/send?phone=5567991648498", avatarUrl: "https://picsum.photos/seed/bruno/200" },
            { nome: "Karlos Goes", link: "https://api.whatsapp.com/send?phone=5569993635351", avatarUrl: "https://picsum.photos/seed/karlos/200" },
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
