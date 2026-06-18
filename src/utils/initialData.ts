import { PortDocument } from '../types';

export const INITIAL_DOCUMENTS: PortDocument[] = [
  {
    id: 'brazil_santos',
    fileName: 'brazil_santos.txt',
    title: 'Santos Port Terminal - ECSA Logistic Hub',
    content: `Santos Port Terminal - ECSA Logistic Hub
Location & Country: Santos, Brazil
Logistic Description: Gateway for over 25% of Brazil's foreign trade. Handles massive agricultural and industrial container traffic.
Operator / Concessionary: BTP (Brasil Terminal Portuário), Santos Brasil, DP World Santos, overseen by state-owned APS.
Infrastructure: Deepwater berths, specialized automated container yards, rail connection networks.
Cargo: Containers, sugarcane, coffee, soy, vehicles, industrial machinery.
Navy / Shipping Lines: Maersk, MSC, CMA CGM, Hapag Lloyd, ONE, COSCO.`
  },
  {
    id: 'brazil_paranagua',
    fileName: 'brazil_paranagua.txt',
    title: 'Paranaguá Port Terminal - Agricultural & Container Node',
    content: `Paranaguá Port Terminal - Agricultural & Container Node
Location & Country: Paranaguá, Brazil
Logistic Description: Secondary ECSA gateway specializing heavily in grain bulk exports and growing containerized trade.
Operator / Concessionary: Managed heavily by TCP (Terminal de Contenedores de Paranaguá), controlled by China Merchants Port (CMPort).
Infrastructure: Deep drafts, extensive grain silos, dedicated container berths with post Panamax STS cranes.
Cargo: Soybeans, corn, frozen meats (reefers), automotive parts, containers.
Navy / Shipping Lines: COSCO, MSC, Ocean Network Express (ONE), CMA CGM.`
  },
  {
    id: 'brazil_navegantes',
    fileName: 'brazil_navegantes.txt',
    title: 'Itajaí & Navegantes Port Terminals - Santa Catarina Corridor',
    content: `Itajaí & Navegantes Port Terminals - Santa Catarina Corridor
Location & Country: Itajaí & Navegantes, Brazil
Logistic Description: Handles high-density reefer cargo, frozen poultry and seafood exports, and industrial manufacturing components. It is a critical logistics corridor in Southern Brazil.
Operator / Concessionary: Itajaí is managed by JBS/Seara (temporary operator) / Navegantes is fully operated by Portonave (TIL group).
Infrastructure: Advanced cold storage systems, custom container yard, high-perigee mobile harbor cranes, and deep dredging lanes.
Cargo: Frozen seafood, poultry, chicken logs, reefer containers, manufactured goods.
Navy / Shipping Lines: MSC, Maersk, Hapag-Lloyd, ONE, COSCO.`
  },
  {
    id: 'brazil_rio_grande',
    fileName: 'brazil_rio_grande.txt',
    title: 'Rio Grande Port Terminal - Southern Brazil Gate',
    content: `Rio Grande Port Terminal - Southern Brazil Gate
Location & Country: Rio Grande, Brazil
Logistic Description: Strategic maritime outlet serving the industrial and agricultural output of Rio Grande do Sul.
Operator / Concessionary: Main container facility operated by Wilson Sons (Tecon Rio Grande).
Infrastructure: Modern reefer container facilities, high-capacity grain loading systems.
Cargo: Rice, timber, frozen poultry, automotive components, chemicals.
Navy / Shipping Lines: Hapag Lloyd, Maersk, MSC, ONE.`
  },
  {
    id: 'brazil_rio_janeiro',
    fileName: 'brazil_rio_janeiro.txt',
    title: 'Rio de Janeiro Marine Terminals - Sepetiba Bay Gateway',
    content: `Rio de Janeiro Marine Terminals - Sepetiba Bay Gateway
Location & Country: Río de Janeiro, Brazil
Logistic Description: Processes heavy industrial metallurgy exports, consumer product containers, iron ore, and automotive vehicles.
Operator / Concessionary: Terminals operated by ICTSI (MultiTerminais) and Sepetiba Tecon.
Infrastructure: Solid bulk terminals, custom heavy gantries, specialized vehicle roll-on roll-off berths.
Cargo: Containers, iron ore, steel products, vehicles, heavy industrial machinery.
Navy / Shipping Lines: Maersk, MSC, CMA CGM, Hapag-Lloyd, COSCO.`
  },
  {
    id: 'argentina_buenos_aires',
    fileName: 'argentina_buenos_aires.txt',
    title: 'Buenos Aires Port Terminal - Argentine Industrial Core',
    content: `Buenos Aires Port Terminal - Argentine Industrial Core
Location & Country: Buenos Aires, Argentina
Logistic Description: The primary container gateway for Argentina, feeding the major national consumption and manufacturing zones.
Operator / Concessionary: DP World (TRP) and APM Terminals (Terminal 4).
Infrastructure: Multiple finger piers, urban rail integration, specialized container yards.
Cargo: Consumer items, machinery, wines, beef, chemical products.
Navy / Shipping Lines: MSC, Maersk, Hapag Lloyd, Hamburg Süd.`
  },
  {
    id: 'argentina_exolgan_dock_sud',
    fileName: 'argentina_exolgan_dock_sud.txt',
    title: 'Exolgan Dock Sud Terminal - River Plate Connectivity',
    content: `Exolgan Dock Sud Terminal - River Plate Connectivity
Location & Country: Avellaneda (Dock Sud), Argentina
Logistic Description: Highly efficient private alternative positioned just outside the Buenos Aires municipal limits.
Operator / Concessionary: Fully operated by Exolgan (controlled by PSA International).
Infrastructure: High-density straddle carrier yard, automated gates, post Panamax ship-to-shore capabilities.
Cargo: Containerized electronics, chemicals, auto parts, agricultural exports.
Navy / Shipping Lines: CMA CGM, COSCO, MSC, ONE.`
  },
  {
    id: 'uruguay_montevideo',
    fileName: 'uruguay_montevideo.txt',
    title: 'Montevideo Port Terminal - Río de la Plata Hub',
    content: `Montevideo Port Terminal - Río de la Plata Hub
Location & Country: Montevideo, Uruguay
Logistic Description: Deepwater natural harbor acting as a crucial regional feeder and transshipment hub for the River Plate basin.
Operator / Concessionary: Katoen Natie (Terminal Cuenca del Plata) and state authority ANP.
Infrastructure: Dedicated deep container docks, expanding terminal yards, specialized reefer capacity.
Cargo: Beef, cellulose, dairy products, regional transshipments from Paraguay/Bolivia.
Navy / Shipping Lines: Maersk, MSC, Hapag Lloyd, Zim, Evergreen.`
  },
  {
    id: 'peru_callao',
    fileName: 'peru_callao.txt',
    title: 'Callao Port Terminal - WCSA Principal Gateway',
    content: `Callao Port Terminal - WCSA Principal Gateway
Location & Country: Callao, Peru
Logistic Description: The premier logistical powerhouse on the West Coast, processing over 70% of Peru's containerized cargo.
Operator / Concessionary: South Terminal: DP World Callao | North Terminal: APM Terminals Callao.
Infrastructure: Super Post-Panamax STS cranes, vast reefer stations, deep-water draft berths.
Cargo: Mineral concentrates, fishmeal, fresh fruits, textiles, manufacturing imports.
Navy / Shipping Lines: Maersk, MSC, CMA CGM, Hapag Lloyd, COSCO, ONE.`
  },
  {
    id: 'peru_chancay',
    fileName: 'peru_chancay.txt',
    title: 'Chancay Megaport - Deepwater South America Gate',
    content: `Chancay Megaport - Deepwater South America Gate
Location & Country: Chancay, Peru
Logistic Description: Newly developed mega-hub built to handle direct ultra-large container ships from Asia, bypassing North American transfers and offering super-fast connectivity.
Operator / Concessionary: Exclusively developed and operated by COSCO Shipping Ports (60%) and Volcan.
Infrastructure: Natural 17.8-meter deep draft, automated terminal equipment, direct tunnel bypass.
Cargo: Bulk minerals, agro-industrial exports, high-volume Asian imports.
Navy / Shipping Lines: COSCO Shipping Lines, OOCL, Wan Hai.`
  },
  {
    id: 'peru_paita',
    fileName: 'peru_paita.txt',
    title: 'Paita Port Terminal - Northern Peru Agro-Export Hub',
    content: `Paita Port Terminal - Northern Peru Agro-Export Hub
Location & Country: Paita, Peru
Logistic Description: High-efficiency terminal managing the massive fishing and agricultural output of northern Peru.
Operator / Concessionary: Operated under private concession by Terminales Portuarios Euroandinos (TPE).
Infrastructure: Modernized container yard, high-density reefer plugs, specialized mobile harbor cranes.
Cargo: Frozen fish, grapes, mangoes, avocados, organic bananas.
Navy / Shipping Lines: Maersk, MSC, CMA CGM, Hapag Lloyd.`
  },
  {
    id: 'peru_matarani',
    fileName: 'peru_matarani.txt',
    title: 'Matarani Port Terminal - Southern Peru Bulk Outpost',
    content: `Matarani Port Terminal - Southern Peru Bulk Outpost
Location & Country: Matarani, Peru
Logistic Description: Essential maritime trade hub for southern Peru, critical for bulk shipping minerals and agricultural products.
Operator / Concessionary: Operated by TISUR (Terminal Internacional del Sur).
Infrastructure: Specialized mineral conveyor belts, hermetic bulk silos, deep water bulk berths.
Cargo: Copper concentrate, zinc, grain bulk, automotive shipments.
Navy / Shipping Lines: COSCO, MSC, Hapag-Lloyd, ONE.`
  },
  {
    id: 'chile_san_antonio',
    fileName: 'chile_san_antonio.txt',
    title: 'San Antonio Port Terminal - Chilean Central Hub',
    content: `San Antonio Port Terminal - Chilean Central Hub
Location & Country: San Antonio, Chile
Logistic Description: Chile's largest port by volume, directly serving the Santiago metropolitan industrial consumption zone.
Operator / Concessionary: STI (San Antonio Terminal Internacional) and Puerto Central (DP World San Antonio).
Infrastructure: Intermodal rail yards, robust breakwater security, heavy container processing docks.
Cargo: Copper cathodes, fresh fruit reefers, wine, imported vehicles.
Navy / Shipping Lines: MSC, Hapag Lloyd, Maersk, ONE, COSCO.`
  },
  {
    id: 'chile_valparaiso',
    fileName: 'chile_valparaiso.txt',
    title: 'Valparaíso Port Terminal - Chile Western Portal',
    content: `Valparaíso Port Terminal - Chile Western Portal
Location & Country: Valparaíso, Chile
Logistic Description: Historically renowned deepwater container hub and agricultural export hub on the west coast of South America, servicing central Chile.
Operator / Concessionary: Concessioned to TPS (Terminal Pacífico Sur) and TCVAL.
Infrastructure: Deep-draft berths, high-efficiency container terminals, fruit cold-chain warehouse facilities.
Cargo: Grapes, stone fruits, copper cathodes, wine casks, retail consumer goods.
Navy / Shipping Lines: Maersk, MSC, Hapag-Lloyd, COSCO, Ocean Network Express (ONE).`
  },
  {
    id: 'ecuador_guayaquil',
    fileName: 'ecuador_guayaquil.txt',
    title: 'Guayaquil Port Network - Ecuadorian Maritime Gateway',
    content: `Guayaquil Port Network - Ecuadorian Maritime Gateway
Location & Country: Guayaquil, Ecuador
Logistic Description: Estuary port complex managing the vast majority of Ecuador's non-oil containerized international trade.
Operator / Concessionary: Contecon Guayaquil (ICTSI), Inarpi, and Bananapuerto (Dole).
Infrastructure: Specialized private banana loading slips, extensive river dredging lanes, reefer networks.
Cargo: Bananas, frozen shrimp, cacao, wood products, retail imports.
Navy / Shipping Lines: Maersk, MSC, CMA CGM, Hapag Lloyd.`
  },
  {
    id: 'ecuador_posorja',
    fileName: 'ecuador_posorja.txt',
    title: 'Posorja Deep-Water Port - DP World Ecuador',
    content: `Posorja Deep-Water Port - DP World Ecuador
Location & Country: Posorja, Ecuador
Logistic Description: Newly constructed deep-water marine portal boosting Ecuador's global container logistics capacity.
Operator / Concessionary: Developed and operated under a long-term concession by DP World Posorja.
Infrastructure: Modern deep-draft docks, post-Panamax cranes, streamlined custom inspection gate lanes.
Cargo: Reefers, bananas, seafood, manufactured product imports.
Navy / Shipping Lines: DP World, Maersk, MSC, Hapag-Lloyd.`
  },
  {
    id: 'colombia_buenaventura',
    fileName: 'colombia_buenaventura.txt',
    title: 'Buenaventura Port Complex - Colombian Pacific Gateway',
    content: `Buenaventura Port Complex - Colombian Pacific Gateway
Location & Country: Buenaventura, Colombia
Logistic Description: Main Colombian Pacific node connecting the industrialized interior (Bogotá/Cali) to global sea lanes.
Operator / Concessionary: Sociedad Portuaria Regional (SPRBun) and TCBUEN (APM Terminals).
Infrastructure: High-elevation security perimeters, dense container yards, intermodal highway nodes.
Cargo: Coffee, sugar, biochemicals, textiles, consumer goods.
Navy / Shipping Lines: CMA CGM, Maersk, MSC, Hapag Lloyd, COSCO.`
  },
  {
    id: 'mexico_manzanillo',
    fileName: 'mexico_manzanillo.txt',
    title: 'Manzanillo Pacific Terminal - Mexican Industrial Gateway',
    content: `Manzanillo Pacific Terminal - Mexican Industrial Gateway
Location & Country: Manzanillo, Mexico
Logistic Description: Mexico’s busiest Pacific gateway, primarily funneling supply chains from Asia to central industrial complexes.
Operator / Concessionary: CONTECON Manzanillo (ICTSI) and TIMSA (Hutchison Ports).
Infrastructure: Automated rail-mounted gantry cranes, massive intermodal rail terminals, deep docks.
Cargo: Electronics, auto parts, chemicals, steel, consumer merchandise.
Navy / Shipping Lines: COSCO, CMA CGM, Maersk, MSC, ONE, Hapag-Lloyd.`
  },
  {
    id: 'mexico_lazaro_cardenas',
    fileName: 'mexico_lazaro_cardenas.txt',
    title: 'Lázaro Cárdenas Terminal - Intermodal Pacific Hub',
    content: `Lázaro Cárdenas Terminal - Intermodal Pacific Hub
Location & Country: Lázaro Cárdenas, Mexico
Logistic Description: High-capacity deepwater port with unmatched rail corridors leading directly to the US border.
Operator / Concessionary: Hutchison Ports (LCT) and APM Terminals Lázaro Cárdenas.
Infrastructure: 18-meter depth channels, fully automated container gates, massive storage yards.
Cargo: Automotive units, bulk minerals, containerized manufacturing goods.
Navy / Shipping Lines: Maersk, MSC, COSCO, Hapag-Lloyd.`
  },
  {
    id: 'panama_balboa',
    fileName: 'panama_balboa.txt',
    title: 'Balboa Port Terminal - Panama Canal Pacific Hub',
    content: `Balboa Port Terminal - Panama Canal Pacific Hub
Location & Country: Balboa, Panama
Logistic Description: Strategic transshipment mega-hub located at the Pacific mouth of the Panama Canal.
Operator / Concessionary: Hutchison Ports (PPC - Panama Ports Company).
Infrastructure: Extensive container berths parallel to the canal lane, massive ship-to-shore fleet.
Cargo: Transshipment containers, dry bulk, marine fuel supplies.
Navy / Shipping Lines: MSC, Maersk, CMA CGM, COSCO, Evergreen.`
  },
  {
    id: 'guatemala_quetzal',
    fileName: 'guatemala_quetzal.txt',
    title: 'Puerto Quetzal Terminal - Pacific Coast Logistics',
    content: `Puerto Quetzal Terminal - Pacific Coast Logistics
Location & Country: Puerto Quetzal, Guatemala
Logistic Description: Important Pacific ocean port handling Guatemala's principal agricultural export crops and bulk industrial goods.
Operator / Concessionary: APM Terminals Quetzal.
Infrastructure: Specialized container yard, post-Panamax crane systems, direct rail accessibility.
Cargo: Bananas, coffee beans, sugar bulk, chemical fertilizers, general containerized products.
Navy / Shipping Lines: APM Terminals, MSC, Maersk, Hapag-Lloyd.`
  },
  {
    id: 'costa_rica_caldera',
    fileName: 'costa_rica_caldera.txt',
    title: 'Puerto Caldera Terminal - SPC West Coast Gateway',
    content: `Puerto Caldera Terminal - SPC West Coast Gateway
Location & Country: Puerto Caldera, Costa Rica
Logistic Description: Principal Pacific coast container, bulk, and raw materials gateway for Costa Rica, serving industrial and agribusiness interests.
Operator / Concessionary: Operated by private concessionaire SPC (Sociedad Portuaria de Caldera).
Infrastructure: Deep-ocean grain berths, custom bulk conveyor belts, storage warehouses.
Cargo: Grain bulk, animal feed, tuna fish, automotive imports, containerized industrial inputs.
Navy / Shipping Lines: Hapag-Lloyd, MSC, Maersk, CMA CGM.`
  },
  {
    id: 'panama_colon',
    fileName: 'panama_colon.txt',
    title: 'Colón Port Complex - Caribbean Transshipment Giant',
    content: `Colón Port Complex - Caribbean Transshipment Giant
Location & Country: Colón, Panama
Logistic Description: A premier Caribbean container cluster optimizing transshipment for global east-west lanes.
Operator / Concessionary: MIT (SSA Marine), Cristóbal (Hutchison Ports), and CCT (Evergreen).
Infrastructure: Continuous long-quay berths, massive multi-terminal container staging zones.
Cargo: Global transshipment consumer cargo, electronics, textiles.
Navy / Shipping Lines: Evergreen, MSC, Maersk, CMA CGM, Hapag-Lloyd.`
  },
  {
    id: 'mexico_veracruz',
    fileName: 'mexico_veracruz.txt',
    title: 'Veracruz Port Terminal - Gulf Coast ICAVE Gateway',
    content: `Veracruz Port Terminal - Gulf Coast ICAVE Gateway
Location & Country: Veracruz, Mexico
Logistic Description: Historic and premier maritime trade gateway connecting central Mexico with Europe and the US East Coast.
Operator / Concessionary: Hutchison Ports (ICAVE).
Infrastructure: Brand new northern expansion bays, specialized car carrier docks, modern logistics areas.
Cargo: Automobiles, corn, wheat, industrial machinery, chemicals.
Navy / Shipping Lines: Maersk, MSC, Hapag Lloyd, Grimaldi Lines.`
  },
  {
    id: 'mexico_altamira',
    fileName: 'mexico_altamira.txt',
    title: 'Altamira Port Terminal - Gulf Industrial Gate',
    content: `Altamira Port Terminal - Gulf Industrial Gate
Location & Country: Altamira, Mexico
Logistic Description: Major industrial port and manufacturing hub on the Gulf Coast, coordinating petrochemical and automotive logistics.
Operator / Concessionary: Container facilities operated by IPM (Infraestructura Portuaria Mexicana) and ATP (Altamira Terminal Portuaria).
Infrastructure: Fluid chemicals terminals, container berths, high-capacity gantry systems, warehouses.
Cargo: Petrochemical bulks, automotive parts, steel coils, manufacturing assemblies, containers.
Navy / Shipping Lines: Hapag-Lloyd, MSC, Maersk, CMA CGM.`
  },
  {
    id: 'honduras_cortes',
    fileName: 'honduras_cortes.txt',
    title: 'Puerto Cortés Terminal - OPC Caribbean Hub',
    content: `Puerto Cortés Terminal - OPC Caribbean Hub
Location & Country: Puerto Cortés, Honduras
Logistic Description: Highly secure deepwater container terminal with fast-transit corridors linking Central America to United States Gulf and East Coast ports.
Operator / Concessionary: Fully concessioned to and operated by OPC (Operadora Portuaria Centroamericana), a subsidiary of ICTSI.
Infrastructure: High-tech container crane arrays, specialized refrigerated warehouse slots, fast customs lane networks.
Cargo: Coffee, pineapples, melons, textile apparel, retail imports.
Navy / Shipping Lines: SeaLand, Maersk, MSC, Crowley, Hapag-Lloyd.`
  },
  {
    id: 'costa_rica_limon',
    fileName: 'costa_rica_limon.txt',
    title: 'Limón-Moín Complex - Costa Rican Logistics Edge',
    content: `Limón-Moín Complex - Costa Rican Logistics Edge
Location & Country: Puerto Limón, Costa Rica
Logistic Description: Central American island terminal handling almost the entirety of Costa Rica's container trade.
Operator / Concessionary: APM Terminals Moín (30-year concession).
Infrastructure: Artificial deepwater island terminal, automated green container infrastructure.
Cargo: Pineapples, bananas, medical devices, fresh coffee.
Navy / Shipping Lines: Maersk, Dole Ocean Cargo, Chiquita, MSC.`
  },
  {
    id: 'colombia_cartagena',
    fileName: 'colombia_cartagena.txt',
    title: 'Bahía de Cartagena - Colombian Caribbean Hub',
    content: `Bahía de Cartagena - Colombian Caribbean Hub
Location & Country: Cartagena, Colombia
Logistic Description: State-of-the-art Caribbean transshipment center and domestic gateway with elite productivity metrics.
Operator / Concessionary: Sociedad Portuaria de Cartagena (SPRC) and CONTECAR.
Infrastructure: High-tech security systems, top-tier crane productivity, mega-ship container berths.
Cargo: Coffee, polymers, fresh avocados, transshipment retail cargo.
Navy / Shipping Lines: CMA CGM, Hapag-Lloyd, Maersk, MSC, ONE.`
  },
  {
    id: 'jamaica_kingston',
    fileName: 'jamaica_kingston.txt',
    title: 'Kingston Container Hub - Central Caribbean Feeder',
    content: `Kingston Container Hub - Central Caribbean Feeder
Location & Country: Kingston, Jamaica
Logistic Description: Major transshipment crossroads connecting North America, Europe, and South America lanes.
Operator / Concessionary: Kingston Freeport Terminal Limited (KFTL) (CMA CGM group).
Infrastructure: Deepened navigation channels, post-Panamax crane infrastructure upgrades.
Cargo: Transshipment boxes, consumer retail commodities, spirits, bauxite.
Navy / Shipping Lines: CMA CGM, Zim, Cosco, MSC.`
  },
  {
    id: 'dominican_republic_caucedo',
    fileName: 'dominican_republic_caucedo.txt',
    title: 'Caucedo Port Terminal - Dominican Republic Hub',
    content: `Caucedo Port Terminal - Dominican Republic Hub
Location & Country: Andrés, Dominican Republic
Logistic Description: Modern logistics park and marine terminal situated near Santo Domingo, driving regional assembly networks.
Operator / Concessionary: Fully operated and developed by DP World Caucedo.
Infrastructure: Integrated free trade zone logistics park, rapid-transit container screening.
Cargo: Apparel, medical equipment, electronics, agricultural goods.
Navy / Shipping Lines: DP World Feeder, Maersk, MSC, Hapag-Lloyd.`
  },
  {
    id: 'bahamas_freeport',
    fileName: 'bahamas_freeport.txt',
    title: 'Freeport Container Port - Grand Bahama Transshipment',
    content: `Freeport Container Port - Grand Bahama Transshipment
Location & Country: Freeport, Bahamas
Logistic Description: Strategic transshipment point located just 65 miles off the coast of Florida, US.
Operator / Concessionary: Hutchison Ports (Freeport Container Port - FCP).
Infrastructure: 16-meter deep draft channels, transshipment container handling crane systems.
Cargo: International transshipment containers, consumer electronics.
Navy / Shipping Lines: MSC, Maersk, CMA CGM.`
  },
  {
    id: 'cuba_mariel',
    fileName: 'cuba_mariel.txt',
    title: 'Mariel Container Terminal - Cuba PSA Gateway',
    content: `Mariel Container Terminal - Cuba PSA Gateway
Location & Country: Mariel, Cuba
Logistic Description: High-potential container and general cargo transshipment port within the special economic zone of Cuba, feeding regional trade networks.
Operator / Concessionary: Managed by global operator PSA International.
Infrastructure: Deep-draft container terminal berths, adjacent industrial logistics parks.
Cargo: Sugar bulk, consumer items, raw steel, agricultural containers.
Navy / Shipping Lines: PSA, Evergreen, COSCO, MSC.`
  },
  {
    id: 'colombia_barranquilla',
    fileName: 'colombia_barranquilla.txt',
    title: 'Barranquilla Port Terminal - Magdalena River Gateway',
    content: `Barranquilla Port Terminal - Magdalena River Gateway
Location & Country: Barranquilla, Colombia
Logistic Description: Located on the delta of the Magdalena River, this port serves as a key multimodal hub connecting inland river transit with Atlantic shipping routes.
Operator / Concessionary: Sociedad Portuaria Regional de Barranquilla (SPRB).
Infrastructure: River-maritime docks, general cargo and container yards, specialized coal and grain berths.
Cargo: Grains, steel, coal, containerized consumer products, agricultural inputs.
Navy / Shipping Lines: King Ocean, Seaboard Marine, Hamburg Süd, CMA CGM.`
  },
  {
    id: 'colombia_santa_marta',
    fileName: 'colombia_santa_marta.txt',
    title: 'Santa Marta Port Terminal - Deepwater Atlantic Gate',
    content: `Santa Marta Port Terminal - Deepwater Atlantic Gate
Location & Country: Santa Marta, Colombia
Logistic Description: A natural deep-draft Atlantic harbor, requiring no regular dredging, specialized in high-efficiency coal and agricultural exports.
Operator / Concessionary: Sociedad Portuaria de Santa Marta (SPSM).
Infrastructure: Deep-draft berths, high-performance reefer facilities, automated coal conveyor belts, and bulk grain silos.
Cargo: Bananas, avocados, coal bulk, grain feed, motor vehicles.
Navy / Shipping Lines: Dole Ocean Cargo, Chiquita, MSC, Maersk, Hapag-Lloyd.`
  },
  {
    id: 'chile_coronel',
    fileName: 'chile_coronel.txt',
    title: 'Coronel Port Terminal - Biobío Forestry Gateway',
    content: `Coronel Port Terminal - Biobío Forestry Gateway
Location & Country: Coronel, Chile
Logistic Description: One of Chile's premier southern gateway terminals, optimized for the high-volume export of wood and cellulose pulp products.
Operator / Concessionary: Puerto Coronel S.A.
Infrastructure: Specialized paper-pulp terminals, heavy container berths, intermodal rail lines directly connecting to regional forests.
Cargo: Cellulose, lumber, wood chips, fresh seafood, manufactured parts.
Navy / Shipping Lines: MSC, Hapag-Lloyd, Ocean Network Express (ONE), COSCO.`
  },
  {
    id: 'chile_san_vicente',
    fileName: 'chile_san_vicente.txt',
    title: 'San Vicente Port Terminal - SVTI Industrial Portal',
    content: `San Vicente Port Terminal - SVTI Industrial Portal
Location & Country: Talcahuano (San Vicente), Chile
Logistic Description: A highly protected bay terminal facilitating heavy industrial trade, steel shipments, and general cargo for southern-central Chile.
Operator / Concessionary: SVTI (San Vicente Terminal Internacional), controlled by SAAM and SSA Marine.
Infrastructure: Multi-purpose berths, heavy mobile harbor cranes, specialized reefer yards with automated temperature tracking.
Cargo: Copper cathodes, seafood, cellulose, structural steel rails, agricultural exports.
Navy / Shipping Lines: Maersk, ONE, MSC, COSCO, Hapag-Lloyd.`
  },
  {
    id: 'chile_lirquen',
    fileName: 'chile_lirquen.txt',
    title: 'Lirquén Port Terminal - DP World Southern Hub',
    content: `Lirquén Port Terminal - DP World Southern Hub
Location & Country: Penco (Lirquén), Chile
Logistic Description: Private port facility situated in the Concepción Bay, offering strategic loading capabilities for regional paper and wood pulp manufacturing giants.
Operator / Concessionary: DP World Lirquén.
Infrastructure: Pier-type deepwater docks, specialized warehouse systems for delicate paper goods, direct rail integrations.
Cargo: Cellulose, finished wood planks, steel slabs, fresh fruit shipments.
Navy / Shipping Lines: DP World Feeder, MSC, Maersk, ONE, COSCO.`
  },
  {
    id: 'chile_iquique',
    fileName: 'chile_iquique.txt',
    title: 'Iquique Port Terminal - ZOFRI Trade Connector',
    content: `Iquique Port Terminal - ZOFRI Trade Connector
Location & Country: Iquique, Chile
Logistic Description: A critical northern Chilean outpost linked directly to the Iquique Free Trade Zone (ZOFRI), catering to landlocked trade partners like Bolivia.
Operator / Concessionary: ITI (Iquique Terminal Internacional).
Infrastructure: High-capacity container yard, automated customs gates, modern reefer plugs.
Cargo: Electronic consumer goods, vehicles, mineral ores, agricultural transshipments.
Navy / Shipping Lines: MSC, Hapag-Lloyd, ONE, COSCO, Maersk.`
  },
  {
    id: 'chile_arica',
    fileName: 'chile_arica.txt',
    title: 'Arica Port Terminal - Bolivia Transit Gateway',
    content: `Arica Port Terminal - Bolivia Transit Gateway
Location & Country: Arica, Chile
Logistic Description: The primary maritime gateway for Bolivia's international trade under international treaties, routing over 75% of Bolivia's oceanic cargo imports and exports.
Operator / Concessionary: TPA (Terminal Puerto Arica).
Infrastructure: Specialized bulk mineral depots, high-efficiency grain silos, multi-modal truck and rail marshalling yards.
Cargo: Bolivian soy, mineral concentrates, cereals, heavy machinery, consumer products.
Navy / Shipping Lines: MSC, Hapag-Lloyd, ONE, CMA CGM, COSCO.`
  },
  {
    id: 'peru_pisco',
    fileName: 'peru_pisco.txt',
    title: 'Paracas Port Terminal - Southern Peru Logistics Center',
    content: `Paracas Port Terminal - Southern Peru Logistics Center
Location & Country: Pisco, Peru
Logistic Description: Newly modernised multipurpose oceanic gate serving the highly productive agro-industrial valleys of Ica as well as regional mining operations.
Operator / Concessionary: Terminal Portuario de Paracas (TPP).
Infrastructure: Upgraded bulk minerals storage dome, state-of-the-art reefer container yards, heavy-lift ship-and-shore cranes.
Cargo: Onions, premium table grapes, asparagus, steel coils, copper concentrates.
Navy / Shipping Lines: Maersk, MSC, Hapag-Lloyd, ONE, Hamburg Süd.`
  },
  {
    id: 'peru_salaverry',
    fileName: 'peru_salaverry.txt',
    title: 'Salaverry Port Terminal - Northern Peru Multipurpose Hub',
    content: `Salaverry Port Terminal - Northern Peru Multipurpose Hub
Location & Country: Salaverry, Peru
Logistic Description: Crucial deepwater port driving agro-industrial exports from the massive Chavimochic irrigation agricultural sector.
Operator / Concessionary: Salaverry Terminal Internacional (STI), controlled by Grupo Tramarsa.
Infrastructure: Modernized dual bulk-cargo piers, grain unloaders, sugar warehouses.
Cargo: Sugar cane bulk, anthracite coal, corn, wheat, organic asparagus, fresh berries.
Navy / Shipping Lines: MSC, Maersk, Hapag-Lloyd, CMA CGM.`
  },
  {
    id: 'brazil_pecem',
    fileName: 'brazil_pecem.txt',
    title: 'Pecém Port Terminal - Ceará Hydrogen & Steel Hub',
    content: `Pecém Port Terminal - Ceará Hydrogen & Steel Hub
Location & Country: Pecém, Brazil
Logistic Description: A rapidly expanding industrial port complex in northeastern Brazil, designated as a primary future hub for green hydrogen and export steel.
Operator / Concessionary: Complexo do Pecém (partnership with Port of Rotterdam) / APM Terminals Pecém.
Infrastructure: Deepwater offshore piers, dedicated conveyances, vast industrial integration zones.
Cargo: Steel plates, flat-rolled steel, fuel oil, fruit reefers, wind turbine assemblies.
Navy / Shipping Lines: APM Terminals, MSC, Maersk, CMA CGM, ONE.`
  },
  {
    id: 'brazil_suape',
    fileName: 'brazil_suape.txt',
    title: 'Suape Port Terminal - Northeast Industrial Base',
    content: `Suape Port Terminal - Northeast Industrial Base
Location & Country: Ipojuca (Suape), Brazil
Logistic Description: An integrated port-industrial hub in Pernambuco serving as a primary logistics distributor for Brazil's northeast corridor.
Operator / Concessionary: Tecon Suape (operated by ICTSI).
Infrastructure: Specialized container docks, extensive liquid bulk handling infrastructure, shipyard bays.
Cargo: Liquid chemical petroleums, containerized consumer loads, vehicle parts, plastics.
Navy / Shipping Lines: ICTSI, MSC, Maersk, CMA CGM, Hapag-Lloyd.`
  },
  {
    id: 'brazil_salvador',
    fileName: 'brazil_salvador.txt',
    title: 'Salvador Port Terminal - Bahia Logistics Gateway',
    content: `Salvador Port Terminal - Bahia Logistics Gateway
Location & Country: Salvador, Brazil
Logistic Description: Strategically positioned on Bahia's coast, this container terminal coordinates the agribusiness and petrochemical outputs of Bahia state.
Operator / Concessionary: Tecon Salvador (operated by Wilson Sons).
Infrastructure: High-performance crane runways, automated container tracking yards, extensive reefer capacity.
Cargo: Petrochemicals, cotton bales, pulp exports, fresh fruits, automotive items.
Navy / Shipping Lines: Wilson Sons, MSC, Maersk, ONE, Hapag-Lloyd.`
  },
  {
    id: 'brazil_manaus',
    fileName: 'brazil_manaus.txt',
    title: 'Manaus Port Terminal - Amazon Industrial Lifeline',
    content: `Manaus Port Terminal - Amazon Industrial Lifeline
Location & Country: Manaus, Brazil
Logistic Description: Deep inland freshwater river port processing electronic and motorcycle assembly parts for the Manaus Free Trade Zone.
Operator / Concessionary: Superterminais and Porto Chibatão.
Infrastructure: Specialized floating pier systems (to accommodate drastic Amazon river water level swings).
Cargo: Electronic component kits, domestic appliances, motorcycle parts, processed foodstuffs.
Navy / Shipping Lines: MSC, Maersk, Ocean Network Express (ONE), Log-In.`
  },
  {
    id: 'brazil_itaguai',
    fileName: 'brazil_itaguai.txt',
    title: 'Itaguaí Port Terminal - Sepetiba Bay Heavy Mineral Gate',
    content: `Itaguaí Port Terminal - Sepetiba Bay Heavy Mineral Gate
Location & Country: Itaguaí, Brazil
Logistic Description: A major deepwater bulk mineral terminal in Rio de Janeiro state, serving as the main outlet for Brazil's iron ore mining companies.
Operator / Concessionary: Sepetiba Tecon S.A. and CSN Tecar.
Infrastructure: Automated iron ore loader conveyor belts, deep-draft bulk berths, heavy-capacity rail yards.
Cargo: Iron ore bulk, steel coils, coal, industrial machinery, export containers.
Navy / Shipping Lines: MSC, Maersk, COSCO, Mitsui O.S.K. Lines, Hapag-Lloyd.`
  },
  {
    id: 'argentina_bahia_blanca',
    fileName: 'argentina_bahia_blanca.txt',
    title: 'Bahía Blanca Port Terminal - Southern Grain Matrix',
    content: `Bahía Blanca Port Terminal - Southern Grain Matrix
Location & Country: Bahía Blanca, Argentina
Logistic Description: Located at the southern tip of Buenos Aires province, this deep estuary port serves as the vital outlet for Argentine grain harvests.
Operator / Concessionary: Consorcio de Gestión del Puerto de Bahía Blanca (CGPBB).
Infrastructure: High-capacity grain elevator towers, deep-ocean container berths, chemical storage tanks.
Cargo: Wheat fields harvest, soy oil, petrochemical liquids, barley, general containers.
Navy / Shipping Lines: Hamburg Süd, MSC, Maersk, Grimaldi.`
  },
  {
    id: 'argentina_zarate',
    fileName: 'argentina_zarate.txt',
    title: 'Zárate Port Terminal - Mercosur Automotive Gateway',
    content: `Zárate Port Terminal - Mercosur Automotive Gateway
Location & Country: Zárate, Argentina
Logistic Description: Positioned on the Paraná River, this specialized terminal is the dominant entry and exit gateway for South America's automotive assembly supply chains.
Operator / Concessionary: Terminal Zárate (managed by Grupo Murchison).
Infrastructure: Extensive vehicle storage yards, specialized Roll-on/Roll-off (Ro-Ro) ramps, multi-modal rail yards.
Cargo: Finished passenger vehicles, commercial trucks, agricultural implements, heavy industrial chassis.
Navy / Shipping Lines: NYK Line, Mitsui O.S.K. Lines, K Line, Grimaldi Lines.`
  },
  {
    id: 'guatemala_santo_tomas',
    fileName: 'guatemala_santo_tomas.txt',
    title: 'Santo Tomás de Castilla - EMPORNAC Caribbean Gateway',
    content: `Santo Tomás de Castilla - EMPORNAC Caribbean Gateway
Location & Country: Santo Tomás de Castilla, Guatemala
Logistic Description: Comprehensive national Caribbean seaport handling a heavily diversified load of containers, liquids, and general bulk cargo for Guatemala.
Operator / Concessionary: Empresa Portuaria National Santo Tomás de Castilla (EMPORNAC).
Infrastructure: Multipurpose linear berths, specialized liquid bulk pipelines, agricultural inspection yards.
Cargo: Nickel ore, fresh bananas, vegetable oils, consumer imports, fuel products.
Navy / Shipping Lines: SeaLand, MSC, King Ocean, Great White Fleet.`
  },
  {
    id: 'guatemala_puerto_barrios',
    fileName: 'guatemala_puerto_barrios.txt',
    title: 'Puerto Barrios Terminal - Chiquita Caribbean Core',
    content: `Puerto Barrios Terminal - Chiquita Caribbean Core
Location & Country: Puerto Barrios, Guatemala
Logistic Description: Private-concession Caribbean port facility specialized in highly integrated fruit trade and reefer logistics pipelines.
Operator / Concessionary: Operated by Terminal de Contenedores de Puerto Barrios (associated with Chiquita).
Infrastructure: Temperature-controlled reefer corridors, container marshaling berths, automated gate lanes.
Cargo: Bananas, pineapples, melons, apparel containers, agricultural fertilizers.
Navy / Shipping Lines: Great White Fleet (Chiquita), MSC, CMA CGM.`
  },
  {
    id: 'el_salvador_acajutla',
    fileName: 'el_salvador_acajutla.txt',
    title: 'Acajutla Port Terminal - CEPA Pacific Outlet',
    content: `Acajutla Port Terminal - CEPA Pacific Outlet
Location & Country: Acajutla, El Salvador
Logistic Description: The main commercial seaport of El Salvador, processing crucial export agricultural goods and general fuel imports.
Operator / Concessionary: Comisión Ejecutiva Portuaria Autónoma (CEPA).
Infrastructure: Open-sea offshore berths, specialized bulk sugar warehouse, chemical fertilizer storage domes.
Cargo: Sugar bulk, coffee bags, petroleum derivatives, containerized electronic consumer goods.
Navy / Shipping Lines: Maersk, MSC, Seaboard Marine, Hamburg Süd.`
  },
  {
    id: 'nicaragua_corinto',
    fileName: 'nicaragua_corinto.txt',
    title: 'Corinto Port Terminal - EPN Pacific Hub',
    content: `Corinto Port Terminal - EPN Pacific Hub
Location & Country: Corinto, Nicaragua
Logistic Description: Nicaragua's principal Pacific ocean gateway, handling the country's most critical container, agricultural export, and liquid commerce.
Operator / Concessionary: Empresa Portuaria Nacional (EPN).
Infrastructure: Concessioned container yards, liquid fuel discharge docks, specialized molasses export tanks.
Cargo: Sugar, molasses, cotton, agricultural seeds, fuel oils, consumer goods.
Navy / Shipping Lines: Maersk, MSC, Hapag-Lloyd, Seaboard Marine.`
  },
  {
    id: 'puerto_rico_san_juan',
    fileName: 'puerto_rico_san_juan.txt',
    title: 'San Juan Port Terminal - Caribbean Jones Act Hub',
    content: `San Juan Port Terminal - Caribbean Jones Act Hub
Location & Country: San Juan, Puerto Rico
Logistic Description: Extremely busy island terminal coordinating high-velocity imports from the US mainland under local trade legislation, alongside Eastern Caribbean transshipment.
Operator / Concessionary: Managed primarily by Luis Ayala Colón concession / Crowley and Tote Maritime terminals.
Infrastructure: Roll-on/Roll-off vehicle docks, extensive container crane runways, high-perigee reefer clusters.
Cargo: Manufactured consumer goods, pharmaceutical ingredients, vehicles, temperature-sensitive foodstuffs.
Navy / Shipping Lines: Crowley, Tote Maritime, National Shipping, MSC.`
  },
  {
    id: 'trinidad_port_of_spain',
    fileName: 'trinidad_port_of_spain.txt',
    title: 'Port of Spain Terminal - Southern Caribbean Gateway',
    content: `Port of Spain Terminal - Southern Caribbean Gateway
Location & Country: Port of Spain, Trinidad and Tobago
Logistic Description: Strategic multi-purpose island port serving as the dominant economic hub for the lower Antilles, managing manufactured oil assets and regional distribution.
Operator / Concessionary: Port Authority of Trinidad and Tobago (PATT).
Infrastructure: Deepwater quay berths, bulk mineral depots, container logistics zones.
Cargo: Manufactured plastics, chemicals, petroleum products, steel rods, retail imports.
Navy / Shipping Lines: CMA CGM, MSC, Tropical Shipping, Crowley.`
  },
  {
    id: 'ecuador_manta',
    fileName: 'ecuador_manta.txt',
    title: 'Manta Port Terminal - TPM Deepwater Pacific Gate',
    content: `Manta Port Terminal - TPM Deepwater Pacific Gate
Location & Country: Manta, Ecuador
Logistic Description: A natural deepwater port on Ecuador's central coast, specialized as a major hub for international fishing fleets and car imports.
Operator / Concessionary: Terminal Portuario de Manta (TPM), controlled by Agunsa.
Infrastructure: Post-Panamax multipurpose docks, specialized fishing vessel docks, vehicle storage depots.
Cargo: Frozen tuna crops, passenger cars, grains, general project cargo.
Navy / Shipping Lines: NYK, Mitsui O.S.K., K Line, Hapag-Lloyd, MSC.`
  },
  {
    id: 'mexico_ensenada',
    fileName: 'mexico_ensenada.txt',
    title: 'Ensenada Port Terminal - Hutchison Baja Gateway',
    content: `Ensenada Port Terminal - Hutchison Baja Gateway
Location & Country: Ensenada, Mexico
Logistic Description: Located in Baja California near the US border, this port serves as a crucial supply chain bypass for US-Mexico maquiladora operations.
Operator / Concessionary: Hutchison Ports EIT (Ensenada International Terminal).
Infrastructure: Post-Panamax container yards, intermodal truck connection corridors, cold storage facilities.
Cargo: Manufacturing components, electronics, auto assembly elements, processed agricultural crops.
Navy / Shipping Lines: COSCO, CMA CGM, Maersk, MSC, ONE.`
  },
  {
    id: 'mexico_progreso',
    fileName: 'mexico_progreso.txt',
    title: 'Progreso Port Terminal - APM Yucatan Hub',
    content: `Progreso Port Terminal - APM Yucatan Hub
Location & Country: Progreso (Merida), Mexico
Logistic Description: Accessible via an iconic 6.5 km land pier, this port connects the Yucatan peninsula directly with US Gulf and Caribbean maritime corridors.
Operator / Concessionary: APM Terminals Yucatan.
Infrastructure: Custom long offshore pier line, specialized bulk handling silos, reefer yards.
Cargo: Poultry feed grain, pork exports, beer crates, textile apparel, Yucatan limestone.
Navy / Shipping Lines: APM Terminals, MSC, Maersk, Linea Peninsular.`
  }
];

export const PYTHON_CODE_INDEXER = `"""
File: indexer.py
----------------
This file defines the primary key-concept matching indexer.
It breaks down any sentence stream, cleans words from messy punctuation,
and maps clean unique terms to files where they were parsed.
"""

import sys
import re

def clean_word(word):
    """
    Cleans a word by removing extraneous punctuation, numbers and 
    converting to lowercase to guarantee unified indexes.
    """
    cleaned = ""
    for char in word:
        if char.isalnum():
            cleaned += char.lower()
    return cleaned

def add_to_index(index, filename, file_content):
    """
    Iterates over words of the stream, cleans each, and adds
    it to the index mapping dictionary structure.
    """
    lines = file_content.split('\\n')
    if not lines:
        return
    
    # Title is assumed to be line 1 of the file
    title = lines[0].strip()
    
    for line in lines:
        words = line.split()
        for word in words:
            cleaned = clean_word(word)
            if cleaned:
                if cleaned not in index:
                    index[cleaned] = {}
                index[cleaned][filename] = title
`;

export const PYTHON_CODE_SEARCHENGINE = `"""
File: searchengine.py
---------------------
Processes user search inputs against the built Inverted Dictionary.
Performs boolean logical AND intersections on multiple search keys.
"""

def search_index(index, query_text):
    """
    Given a searchable query_text (single or space-separated multiple keywords),
    filters dictionary keys, performs strict mathematical SET INTERSECTION,
    and returns matching document paths.
    """
    words = query_text.split()
    if not words:
        return {}
        
    cleaned_query_words = []
    for w in words:
        # Clean query terms to match indexed vocabulary keys
        cleaned = "".join(c.lower() for c in w if c.isalnum())
        if cleaned:
            cleaned_query_words.append(cleaned)
            
    if not cleaned_query_words:
        return {}
        
    # Start with matching elements from the first search keyword
    first_term = cleaned_query_words[0]
    if first_term not in index:
        return {}
        
    # Standard format: { filename: title_header }
    matching_docs = set(index[first_term].keys())
    
    # Compute intersection over all other keywords to enforce strict logic
    for term in cleaned_query_words[1:]:
        if term not in index:
            return {}  # No possible intersection if one keyword matches zero docs
        matching_docs = matching_docs.intersection(set(index[term].keys()))
        
    # Build result dictionary containing filenames and titles
    results = {}
    for filename in matching_docs:
        # Grab title from any of the matched term dictionary listings
        results[filename] = index[cleaned_query_words[0]][filename]
        
    return results
`;

export const PYTHON_CODE_MAIN = `"""
File: main.py
-------------
Interactive entry point for the Bajillion Cargo Engine.
Builds the catalog, indexes all .txt manifests, and initiates
the terminal query loop.
"""

import os
from indexer import add_to_index
from searchengine import search_index

PORT_DATA_DIR = "./latam_port_data"

def main():
    print("==============================================")
    print("BAJILLION-ENGINE-LATAM-TRADE-LOGISTICS-INDEXER")
    print("Cross-Country Port Logistics Data Analysis")
    print("==============================================")
    
    # 1. Initialize empty index dictionary
    inverted_index = {}
    
    # 2. Iterate and index all dataset files
    if not os.path.exists(PORT_DATA_DIR):
        print(f"Error: Directory '{PORT_DATA_DIR}' could not be located.")
        return
        
    files = [f for f in os.listdir(PORT_DATA_DIR) if f.endswith('.txt')]
    for filename in files:
        filepath = os.path.join(PORT_DATA_DIR, filename)
        with open(filepath, 'r', encoding='utf-8') as file:
            content = file.read()
            add_to_index(inverted_index, filename, content)
            
    print(f"Indexing completed: {len(files)} port manifests parsed.")
    print("System status: Port database fully mapped and searchable.")
    print("----------------------------------------------")
    
    # 3. Enter query processing loop
    while True:
        query = input("Enter Port, Cargo, or Vessel Keywords (Press Enter to Exit): ")
        if not query.strip():
            print("Exiting search. Goodbye!")
            break
            
        print(f"Search results for parameters: '{query}':")
        matches = search_index(inverted_index, query)
        
        if not matches:
            print("[-] No terminal manifests match those parameters.")
        else:
            for filepath, title in matches.items():
                print(f" [+] Match: {title} (File: {filepath})";
        print()

if __name__ == '__main__':
    main()
`;
