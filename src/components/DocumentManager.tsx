import React, { useState } from 'react';
import { PortDocument } from '../types';
import { FileText, Plus, Trash2, Edit3, Check, AlertCircle } from 'lucide-react';

// Simple Mercator-like projection for Latin America box:
// Longitude range: -115 (West) to -30 (East)
// Latitude range: 32 (North) to -56 (South)
const getCoordinates = (lat: number, lon: number) => {
  // Gracefully clamp values to map boundaries
  const clampedLon = Math.max(-115, Math.min(-30, lon));
  const clampedLat = Math.max(-56, Math.min(32, lat));
  const cx = ((clampedLon - (-115)) / 85) * 100; // mapped to [0, 100]
  const cy = ((32 - clampedLat) / 88) * 120; // mapped to [0, 120]
  return { cx, cy };
};

const getPortMetadata = (doc: PortDocument) => {
  const lowercaseId = doc.id.toLowerCase();
  const titleLower = doc.title.toLowerCase();
  
  // Default fallback values
  let country = 'Latin America';
  let flag = '🌎';
  let lat = -12.04;
  let lon = -77.15;
  let concessionary = 'CEPAL Logistics Hub';
  let category = 'International Terminal';
  let capacityScore = 75;
  let carriers = ['Maersk', 'MSC', 'CMA CGM', 'Hapag-Lloyd'];

  // Precise maps for INITIAL_DOCUMENTS and matching countries
  if (lowercaseId.includes('santos') || titleLower.includes('santos')) {
    country = 'Brazil'; flag = '🇧🇷'; lat = -23.96; lon = -46.33;
    concessionary = 'Santos Port Authority (SPA)'; category = 'ECSA Mega Hub';
    capacityScore = 92; carriers = ['Hapag-Lloyd', 'MSC', 'Hamburg Süd', 'Maersk'];
  } else if (lowercaseId.includes('paranagua') || titleLower.includes('paranaguá') || titleLower.includes('paranagua')) {
    country = 'Brazil'; flag = '🇧🇷'; lat = -25.50; lon = -48.51;
    concessionary = 'TCP Terminal de Paranaguá'; category = 'Agricultural Gateway';
    capacityScore = 85; carriers = ['MSC', 'CMA CGM', 'Hapag-Lloyd'];
  } else if (lowercaseId.includes('navegantes') || titleLower.includes('navegantes')) {
    country = 'Brazil'; flag = '🇧🇷'; lat = -26.89; lon = -48.65;
    concessionary = 'Portonave S.A.'; category = 'High-Tech Container Hub';
    capacityScore = 88; carriers = ['Maersk', 'MSC', 'CMA CGM'];
  } else if (lowercaseId.includes('rio_grande') || titleLower.includes('rio grande')) {
    country = 'Brazil'; flag = '🇧🇷'; lat = -32.16; lon = -52.09;
    concessionary = 'Wilson Sons Rio Grande'; category = 'Southern Gateway';
    capacityScore = 78; carriers = ['MSC', 'Hapag-Lloyd', 'ONE'];
  } else if (lowercaseId.includes('rio_janeiro') || titleLower.includes('rio de janeiro')) {
    country = 'Brazil'; flag = '🇧🇷'; lat = -22.90; lon = -43.12;
    concessionary = 'MultiRio / ICTSI'; category = 'Metropolitan Port';
    capacityScore = 82; carriers = ['Maersk', 'CMA CGM', 'MSC'];
  } else if (lowercaseId.includes('pecem') || titleLower.includes('pecém') || titleLower.includes('pecem')) {
    country = 'Brazil'; flag = '🇧🇷'; lat = -3.54; lon = -38.80;
    concessionary = 'APM Terminals Pecém'; category = 'Industrial Port & Hydrogen';
    capacityScore = 70; carriers = ['Maersk', 'MSC', 'Zim'];
  } else if (lowercaseId.includes('suape') || titleLower.includes('suape')) {
    country = 'Brazil'; flag = '🇧🇷'; lat = -8.39; lon = -34.97;
    concessionary = 'Tecon Suape (ICTSI)'; category = 'North-East Hub';
    capacityScore = 74; carriers = ['MSC', 'CMA CGM', 'Hapag-Lloyd'];
  } else if (lowercaseId.includes('salvador') || titleLower.includes('salvador')) {
    country = 'Brazil'; flag = '🇧🇷'; lat = -12.97; lon = -38.51;
    concessionary = 'Wilson Sons Salvador'; category = 'Regional Deep-water Port';
    capacityScore = 71; carriers = ['MSC', 'Maersk', 'Hapag-Lloyd'];
  } else if (lowercaseId.includes('manaus') || titleLower.includes('manaus')) {
    country = 'Brazil'; flag = '🇧🇷'; lat = -3.14; lon = -59.91;
    concessionary = 'SuperTerminais Manaus'; category = 'Inland Amazon River Port';
    capacityScore = 65; carriers = ['Maersk', 'MSC', 'CMA CGM'];
  } else if (lowercaseId.includes('itaguai') || titleLower.includes('itaguaí') || titleLower.includes('itaguai')) {
    country = 'Brazil'; flag = '🇧🇷'; lat = -22.92; lon = -43.86;
    concessionary = 'Sepetiba Tecon'; category = 'Mineral & Core Container Gate';
    capacityScore = 80; carriers = ['MSC', 'CMA CGM', 'Cosco'];
  }
  // Argentina
  else if (lowercaseId.includes('buenos_aires') || titleLower.includes('buenos aires')) {
    country = 'Argentina'; flag = '🇦🇷'; lat = -34.59; lon = -58.37;
    concessionary = 'TRP Terminales Río de la Plata'; category = 'ECSA Core Hub';
    capacityScore = 84; carriers = ['MSC', 'Maersk', 'Hapag-Lloyd', 'ONE'];
  } else if (lowercaseId.includes('exolgan') || titleLower.includes('exolgan')) {
    country = 'Argentina'; flag = '🇦🇷'; lat = -34.64; lon = -58.35;
    concessionary = 'Exolgan Container Terminal'; category = 'High Efficiency Hub';
    capacityScore = 86; carriers = ['CMA CGM', 'Hapag-Lloyd', 'Cosco'];
  } else if (lowercaseId.includes('bahia_blanca') || titleLower.includes('bahía blanca') || titleLower.includes('bahia blanca')) {
    country = 'Argentina'; flag = '🇦🇷'; lat = -38.78; lon = -62.30;
    concessionary = 'CGPBB Consortium'; category = 'Grains & Bulk Logistics';
    capacityScore = 72; carriers = ['Hamburg Süd', 'Maersk', 'MSC'];
  } else if (lowercaseId.includes('zarate') || titleLower.includes('zárate') || titleLower.includes('zarate')) {
    country = 'Argentina'; flag = '🇦🇷'; lat = -34.10; lon = -59.03;
    concessionary = 'Terminal Zarate (TZ)'; category = 'Automotive & Logistics Hub';
    capacityScore = 79; carriers = ['Grimaldi', 'NYK Line', 'K Line'];
  }
  // Uruguay
  else if (lowercaseId.includes('montevideo') || titleLower.includes('montevideo')) {
    country = 'Uruguay'; flag = '🇺🇾'; lat = -34.90; lon = -56.21;
    concessionary = 'Katoen Natie Terminal Cuenca'; category = 'ECSA Transshipment Hub';
    capacityScore = 89; carriers = ['MSC', 'Hapag-Lloyd', 'CMA CGM', 'Zim'];
  }
  // Peru
  else if (lowercaseId.includes('callao') || titleLower.includes('callao')) {
    country = 'Peru'; flag = '🇵🇪'; lat = -12.04; lon = -77.15;
    concessionary = 'DP World Callao / APM Terminals'; category = 'WCSA Gateway Hub';
    capacityScore = 95; carriers = ['Maersk', 'MSC', 'CMA CGM', 'Cosco', 'Hapag-Lloyd'];
  } else if (lowercaseId.includes('chancay') || titleLower.includes('chancay')) {
    country = 'Peru'; flag = '🇵🇪'; lat = -11.57; lon = -77.27;
    concessionary = 'Cosco Shipping Chancay'; category = 'Deepwater Mega Port';
    capacityScore = 98; carriers = ['Cosco', 'OOCL', 'Wan Hai'];
  } else if (lowercaseId.includes('paita') || titleLower.includes('paita')) {
    country = 'Peru'; flag = '🇵🇪'; lat = -5.08; lon = -81.11;
    concessionary = 'Terminales Portuarios Euroandinos'; category = 'Perishable Exports Terminal';
    capacityScore = 80; carriers = ['Maersk', 'CMA CGM', 'Hapag-Lloyd'];
  } else if (lowercaseId.includes('matarani') || titleLower.includes('matarani')) {
    country = 'Peru'; flag = '🇵🇪'; lat = -17.00; lon = -72.10;
    concessionary = 'Tisur S.A.'; category = 'Southern Peruvian Mining Gate';
    capacityScore = 76; carriers = ['MSC', 'CMA CGM', 'Zim'];
  } else if (lowercaseId.includes('pisco') || titleLower.includes('pisco')) {
    country = 'Peru'; flag = '🇵🇪'; lat = -13.71; lon = -76.22;
    concessionary = 'Terminal Portuario Paracas'; category = 'Multi-purpose South Port';
    capacityScore = 68; carriers = ['MSC', 'Maersk', 'CMA CGM'];
  } else if (lowercaseId.includes('salaverry') || titleLower.includes('salaverry')) {
    country = 'Peru'; flag = '🇵🇪'; lat = -8.22; lon = -78.98;
    concessionary = 'Salaverry Terminal Internacional'; category = 'North Peru Agriculture Hub';
    capacityScore = 73; carriers = ['Hapag-Lloyd', 'Maersk', 'MSC'];
  }
  // Chile
  else if (lowercaseId.includes('san_antonio') || titleLower.includes('san antonio')) {
    country = 'Chile'; flag = '🇨🇱'; lat = -33.59; lon = -71.61;
    concessionary = 'DP World San Antonio / STI'; category = 'WCSA High Capacity gate';
    capacityScore = 91; carriers = ['MSC', 'Maersk', 'Hapag-Lloyd', 'ONE'];
  } else if (lowercaseId.includes('valparaiso') || titleLower.includes('valparaíso') || titleLower.includes('valparaiso')) {
    country = 'Chile'; flag = '🇨🇱'; lat = -33.04; lon = -71.62;
    concessionary = 'Terminal Pacífico Sur (TPS)'; category = 'Fruits & Premium Cargo Port';
    capacityScore = 87; carriers = ['MSC', 'Maersk', 'CMA CGM', 'Hapag-Lloyd'];
  } else if (lowercaseId.includes('coronel') || titleLower.includes('coronel')) {
    country = 'Chile'; flag = '🇨🇱'; lat = -37.03; lon = -73.14;
    concessionary = 'Puerto Coronel'; category = 'Forestry & Wood Gateway';
    capacityScore = 75; carriers = ['CMA CGM', 'MSC', 'Hapag-Lloyd'];
  } else if (lowercaseId.includes('san_vicente') || titleLower.includes('san vicente')) {
    country = 'Chile'; flag = '🇨🇱'; lat = -36.73; lon = -73.13;
    concessionary = 'SVTI / SAAM'; category = 'Steel & Petrochemical Gate';
    capacityScore = 74; carriers = ['Maersk', 'ONE', 'Cosco'];
  } else if (lowercaseId.includes('lirquen') || titleLower.includes('lirquén') || titleLower.includes('lirquen')) {
    country = 'Chile'; flag = '🇨🇱'; lat = -36.71; lon = -72.98;
    concessionary = 'Puerto Lirquén'; category = 'Regional Biobío Port';
    capacityScore = 70; carriers = ['MSC', 'Maersk', 'CMA CGM'];
  } else if (lowercaseId.includes('iquique') || titleLower.includes('iquique')) {
    country = 'Chile'; flag = '🇨🇱'; lat = -20.21; lon = -70.15;
    concessionary = 'Iquique Terminal Internacional'; category = 'Duty Free Zone Connector';
    capacityScore = 77; carriers = ['MSC', 'Hapag-Lloyd', 'CMA CGM'];
  } else if (lowercaseId.includes('arica') || titleLower.includes('arica')) {
    country = 'Chile'; flag = '🇨🇱'; lat = -18.47; lon = -70.32;
    concessionary = 'Terminal Puerto Arica (TPA)'; category = 'Bolivian Transit Gateway';
    capacityScore = 82; carriers = ['MSC', 'Maersk', 'Cosco', 'Hapag-Lloyd'];
  }
  // Ecuador
  else if (lowercaseId.includes('guayaquil') || titleLower.includes('guayaquil')) {
    country = 'Ecuador'; flag = '🇪🇨'; lat = -2.28; lon = -79.90;
    concessionary = 'Contecon Guayaquil (ICTSI)'; category = 'Banana & Agro Gateway';
    capacityScore = 89; carriers = ['Maersk', 'MSC', 'Hapag-Lloyd', 'CMA CGM'];
  } else if (lowercaseId.includes('posorja') || titleLower.includes('posorja')) {
    country = 'Ecuador'; flag = '🇪🇨'; lat = -2.71; lon = -80.25;
    concessionary = 'DP World Posorja'; category = 'Deepwater Hub';
    capacityScore = 84; carriers = ['Maersk', 'CMA CGM', 'Hapag-Lloyd'];
  } else if (lowercaseId.includes('manta') || titleLower.includes('manta')) {
    country = 'Ecuador'; flag = '🇪🇨'; lat = -0.95; lon = -80.72;
    concessionary = 'Terminal Portuario de Manta'; category = 'Fish & Cruise Port';
    capacityScore = 67; carriers = ['MSC', 'CMA CGM', 'Maersk'];
  }
  // Colombia
  else if (lowercaseId.includes('buenaventura') || titleLower.includes('buenaventura')) {
    country = 'Colombia'; flag = '🇨🇴'; lat = 3.89; lon = -77.07;
    concessionary = 'Sociedad Portuaria Buenaventura'; category = 'Pacific Inland Gateway';
    capacityScore = 85; carriers = ['CMA CGM', 'MSC', 'Cosco', 'Hapag-Lloyd'];
  } else if (lowercaseId.includes('cartagena') || titleLower.includes('cartagena')) {
    country = 'Colombia'; flag = '🇨🇴'; lat = 10.40; lon = -75.52;
    concessionary = 'SPRC / Contecar Cartagena'; category = 'Caribbean Transshipment Hub';
    capacityScore = 94; carriers = ['Maersk', 'CMA CGM', 'Hapag-Lloyd', 'Hamburg Süd'];
  } else if (lowercaseId.includes('barranquilla') || titleLower.includes('barranquilla')) {
    country = 'Colombia'; flag = '🇨🇴'; lat = 10.99; lon = -74.79;
    concessionary = 'Puerto de Barranquilla'; category = 'Fluvial Ocean Terminal';
    capacityScore = 75; carriers = ['Hapag-Lloyd', 'Zim', 'CMA CGM'];
  } else if (lowercaseId.includes('santa_marta') || titleLower.includes('santa marta')) {
    country = 'Colombia'; flag = '🇨🇴'; lat = 11.24; lon = -74.21;
    concessionary = 'SMIT Santa Marta'; category = 'Coal & Bulk Premium Terminal';
    capacityScore = 73; carriers = ['Maersk', 'Hamburg Süd', 'CMA CGM'];
  }
  // Mexico
  else if (lowercaseId.includes('manzanillo') || titleLower.includes('manzanillo')) {
    country = 'Mexico'; flag = '🇲🇽'; lat = 19.05; lon = -104.31;
    concessionary = 'CONTECON / SSA Mexico'; category = 'Pacific Gateway Hub';
    capacityScore = 93; carriers = ['Maersk', 'CMA CGM', 'Cosco', 'Zim', 'MSC'];
  } else if (lowercaseId.includes('lazaro') || titleLower.includes('lázaro') || titleLower.includes('lazaro')) {
    country = 'Mexico'; flag = '🇲🇽'; lat = 17.93; lon = -102.18;
    concessionary = 'APM Terminals Mexico'; category = 'Industrial Core Hub';
    capacityScore = 88; carriers = ['Maersk', 'Cosco', 'ONE', 'HMM'];
  } else if (lowercaseId.includes('veracruz') || titleLower.includes('veracruz')) {
    country = 'Mexico'; flag = '🇲🇽'; lat = 19.20; lon = -96.14;
    concessionary = 'ICAVE / Hutchison Ports'; category = 'Gulf of Mexico Hub';
    capacityScore = 87; carriers = ['MSC', 'CMA CGM', 'Hapag-Lloyd', 'Maersk'];
  } else if (lowercaseId.includes('altamira') || titleLower.includes('altamira')) {
    country = 'Mexico'; flag = '🇲🇽'; lat = 22.38; lon = -97.93;
    concessionary = 'IPM Altamira'; category = 'Petrochemical & Steel Hub';
    capacityScore = 78; carriers = ['Hapag-Lloyd', 'Cosco', 'MSC'];
  } else if (lowercaseId.includes('ensenada') || titleLower.includes('ensenada')) {
    country = 'Mexico'; flag = '🇲🇽'; lat = 31.86; lon = -116.63;
    concessionary = 'Hutchison Ports EIT'; category = 'Baja California Gateway';
    capacityScore = 74; carriers = ['Maersk', 'MSC', 'Zim'];
  } else if (lowercaseId.includes('progreso') || titleLower.includes('progreso')) {
    country = 'Mexico'; flag = '🇲🇽'; lat = 21.28; lon = -89.66;
    concessionary = 'APM Terminals Yucatan'; category = 'Yucatán Peninsula Gateway';
    capacityScore = 71; carriers = ['Maersk', 'CMA CGM', 'MSC'];
  }
  // Panama
  else if (lowercaseId.includes('balboa') || titleLower.includes('balboa')) {
    country = 'Panama'; flag = '🇵🇦'; lat = 8.95; lon = -79.57;
    concessionary = 'PPC Panama Ports Company'; category = 'Interoceanic Canal Hub';
    capacityScore = 96; carriers = ['Maersk', 'MSC', 'CMA CGM', 'Cosco', 'Hapag-Lloyd'];
  } else if (lowercaseId.includes('colon') || titleLower.includes('colón') || titleLower.includes('colon')) {
    country = 'Panama'; flag = '🇵🇦'; lat = 9.36; lon = -79.91;
    concessionary = 'MIT Panama / CCT'; category = 'Atlantic Canal Mega Hub';
    capacityScore = 95; carriers = ['Evergreen', 'MSC', 'Hapag-Lloyd', 'Maersk'];
  }
  // Central America
  else if (lowercaseId.includes('quetzal') || titleLower.includes('quetzal')) {
    country = 'Guatemala'; flag = '🇬🇹'; lat = 13.92; lon = -90.79;
    concessionary = 'APM Terminals Quetzal'; category = 'Pacific Central America Hub';
    capacityScore = 81; carriers = ['Maersk', 'MSC', 'ONE'];
  } else if (lowercaseId.includes('santo_tomas') || titleLower.includes('santo tomas')) {
    country = 'Guatemala'; flag = '🇬🇹'; lat = 15.69; lon = -88.58;
    concessionary = 'EMPORNAC Guatemala'; category = 'Caribbean Access Port';
    capacityScore = 76; carriers = ['CMA CGM', 'Maersk', 'King Ocean'];
  } else if (lowercaseId.includes('puerto_barrios') || titleLower.includes('puerto barrios')) {
    country = 'Guatemala'; flag = '🇬🇹'; lat = 15.73; lon = -88.60;
    concessionary = 'Chiquita Brands / Cobigua'; category = 'Reefer Fruit Gateway';
    capacityScore = 73; carriers = ['Great White Fleet', 'Crowley'];
  } else if (lowercaseId.includes('caldera') || titleLower.includes('caldera')) {
    country = 'Costa Rica'; flag = '🇨🇷'; lat = 9.91; lon = -84.72;
    concessionary = 'SPC Sociedad Portuaria Caldera'; category = 'Pacific Costa Rica Gate';
    capacityScore = 79; carriers = ['Maersk', 'MSC', 'Hapag-Lloyd'];
  } else if (lowercaseId.includes('limon') || titleLower.includes('limón') || titleLower.includes('limon')) {
    country = 'Costa Rica'; flag = '🇨🇷'; lat = 9.99; lon = -83.03;
    concessionary = 'APM Terminals Moín'; category = 'Eco-efficient Caribbean Portal';
    capacityScore = 88; carriers = ['Maersk', 'CMA CGM', 'Hapag-Lloyd', 'Dole'];
  } else if (lowercaseId.includes('cortes') || titleLower.includes('cortés') || titleLower.includes('cortes')) {
    country = 'Honduras'; flag = '🇭🇳'; lat = 15.79; lon = -87.94;
    concessionary = 'OPC Operadora Portuaria'; category = 'Northern Triangle Gateway';
    capacityScore = 83; carriers = ['Sealand', 'Maersk', 'CMA CGM', 'Crowley'];
  } else if (lowercaseId.includes('acajutla') || titleLower.includes('acajutla')) {
    country = 'El Salvador'; flag = '🇸🇻'; lat = 13.59; lon = -89.83;
    concessionary = 'CEPA El Salvador'; category = 'National Gateway';
    capacityScore = 75; carriers = ['MSC', 'CMA CGM', 'Maersk'];
  } else if (lowercaseId.includes('corinto') || titleLower.includes('corinto')) {
    country = 'Nicaragua'; flag = '🇳🇮'; lat = 12.48; lon = -87.17;
    concessionary = 'EPN Nicaragua'; category = 'Pacific Coast Portal';
    capacityScore = 70; carriers = ['CMA CGM', 'MSC', 'Hapag-Lloyd'];
  }
  // Caribbean
  else if (lowercaseId.includes('kingston') || titleLower.includes('kingston')) {
    country = 'Jamaica'; flag = '🇯🇲'; lat = 17.97; lon = -76.79;
    concessionary = 'KFTL Kingston Wharves'; category = 'Caribbean Transshipment Hub';
    capacityScore = 86; carriers = ['CMA CGM', 'Zim', 'Cosco'];
  } else if (lowercaseId.includes('caucedo') || titleLower.includes('caucedo')) {
    country = 'Dominican Republic'; flag = '🇩🇴'; lat = 18.43; lon = -69.63;
    concessionary = 'DP World Caucedo'; category = 'Modern Caribbean Hub';
    capacityScore = 91; carriers = ['Maersk', 'MSC', 'CMA CGM', 'Hapag-Lloyd'];
  } else if (lowercaseId.includes('freeport') || titleLower.includes('freeport')) {
    country = 'Bahamas'; flag = '🇧🇸'; lat = 26.54; lon = -78.71;
    concessionary = 'FCP Hutchison Ports'; category = 'Deepwater Hub & Relay';
    capacityScore = 88; carriers = ['MSC', 'Maersk', 'Sealand'];
  } else if (lowercaseId.includes('mariel') || titleLower.includes('mariel')) {
    country = 'Cuba'; flag = '🇨🇺'; lat = 23.00; lon = -82.75;
    concessionary = 'TCVAL Mariel S.A.'; category = 'Special Development Zone';
    capacityScore = 60; carriers = ['Melfi Marine', 'CMA CGM', 'Cosco'];
  } else if (lowercaseId.includes('san_juan') || titleLower.includes('san juan')) {
    country = 'Puerto Rico'; flag = '🇵🇷'; lat = 18.46; lon = -66.11;
    concessionary = 'PRPA Puerto Rico Authority'; category = 'Domestic Supply Hub';
    capacityScore = 81; carriers = ['Crowley', 'TOTE Maritime', 'Trailer Bridge'];
  } else if (lowercaseId.includes('port_of_spain') || titleLower.includes('port of spain')) {
    country = 'Trinidad & Tobago'; flag = '🇹🇹'; lat = 10.65; lon = -61.52;
    concessionary = 'PATT Port Authority Trinidad'; category = 'Southern Caribbean Gateway';
    capacityScore = 72; carriers = ['CMA CGM', 'Zim', 'Cosco'];
  }

  // Dynamic regex extraction from document text if country is still default
  if (country === 'Latin America') {
    if (titleLower.includes('brazil') || lowercaseId.includes('brazil')) { country = 'Brazil'; flag = '🇧🇷'; }
    else if (titleLower.includes('peru') || lowercaseId.includes('peru')) { country = 'Peru'; flag = '🇵🇪'; }
    else if (titleLower.includes('chile') || lowercaseId.includes('chile')) { country = 'Chile'; flag = '🇨🇱'; }
    else if (titleLower.includes('argentina') || lowercaseId.includes('argentina')) { country = 'Argentina'; flag = '🇦🇷'; }
    else if (titleLower.includes('mexico') || lowercaseId.includes('mexico')) { country = 'Mexico'; flag = '🇲🇽'; }
    else if (titleLower.includes('panama') || lowercaseId.includes('panama')) { country = 'Panama'; flag = '🇵🇦'; }
    else if (titleLower.includes('colombia') || lowercaseId.includes('colombia')) { country = 'Colombia'; flag = '🇨🇴'; }
    else if (titleLower.includes('ecuador') || lowercaseId.includes('ecuador')) { country = 'Ecuador'; flag = '🇪🇨'; }
    else if (titleLower.includes('uruguay') || lowercaseId.includes('uruguay')) { country = 'Uruguay'; flag = '🇺🇾'; }
    else if (titleLower.includes('guatemala') || lowercaseId.includes('guatemala')) { country = 'Guatemala'; flag = '🇬🇹'; }
    else if (titleLower.includes('costa') || lowercaseId.includes('costa')) { country = 'Costa Rica'; flag = '🇨🇷'; }
    else if (titleLower.includes('honduras') || lowercaseId.includes('honduras')) { country = 'Honduras'; flag = '🇭🇳'; }
  }

  return { country, flag, lat, lon, concessionary, category, capacityScore, carriers };
};

interface DocumentManagerProps {
  documents: PortDocument[];
  activeDocId: string | null;
  setActiveDocId: (id: string | null) => void;
  onAddDocument: (doc: Omit<PortDocument, 'id'>) => void;
  onUpdateDocument: (doc: PortDocument) => void;
  onDeleteDocument: (id: string) => void;
}

export default function DocumentManager({
  documents,
  activeDocId,
  setActiveDocId,
  onAddDocument,
  onUpdateDocument,
  onDeleteDocument
}: DocumentManagerProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  
  // Create state
  const [isCreating, setIsCreating] = useState(false);
  const [newFileName, setNewFileName] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const activeDoc = documents.find(d => d.id === activeDocId);

  const startEdit = () => {
    if (!activeDoc) return;
    setEditTitle(activeDoc.title);
    setEditContent(activeDoc.content);
    setIsEditing(true);
  };

  const handleSave = () => {
    if (!activeDoc) return;
    if (!editTitle.trim() || !editContent.trim()) {
      alert("Title and content cannot be empty.");
      return;
    }
    
    // Automatically set the first line as the file title if it was changed
    const contentLines = editContent.split('\n');
    const firstLine = contentLines[0]?.trim();
    const finalizedTitle = firstLine || editTitle;

    onUpdateDocument({
      ...activeDoc,
      title: finalizedTitle,
      content: editContent
    });
    setIsEditing(false);
  };

  const startCreate = () => {
    setNewFileName('');
    setNewTitle('');
    setNewContent('');
    setErrorMessage('');
    setIsCreating(true);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Validations
    if (!newFileName.trim()) {
      setErrorMessage('Filename is required.');
      return;
    }
    
    // Auto add .txt extension
    let fName = newFileName.trim().toLowerCase();
    if (!fName.endsWith('.txt')) {
      fName += '.txt';
    }

    if (documents.some(doc => doc.fileName === fName)) {
      setErrorMessage(`A document with the name "${fName}" already exists.`);
      return;
    }

    if (!newTitle.trim()) {
      setErrorMessage('A descriptive title is required.');
      return;
    }

    if (!newContent.trim()) {
      setErrorMessage('Document content cannot be empty.');
      return;
    }

    // Force first line to be the title if not match
    let finalContent = newContent.trim();
    const firstLine = finalContent.split('\n')[0]?.trim();
    if (firstLine !== newTitle.trim()) {
      finalContent = `${newTitle.trim()}\n${finalContent}`;
    }

    onAddDocument({
      fileName: fName,
      title: newTitle.trim(),
      content: finalContent
    });

    // Reset and select the newly created document
    setIsCreating(false);
    const generatedId = fName.replace('.txt', '').replace(/\s+/g, '_');
    setActiveDocId(generatedId);
  };

  const handleDelete = (id: string, fileName: string) => {
    if (confirm(`Are you sure you want to delete "${fileName}"? This will rebuild the inverted index.`)) {
      onDeleteDocument(id);
      if (activeDocId === id) {
        const remaining = documents.filter(d => d.id !== id);
        setActiveDocId(remaining[0]?.id || null);
      }
    }
  };

  return (
    <div className="bg-polish-panel border-2 border-polish-dark flex flex-col h-auto min-h-[680px] rounded-none shadow-[4px_4px_0px_0px_#141414] overflow-hidden">
      
      {/* DB Header */}
      <div className="bg-[#141414] text-white px-5 py-4 flex items-center justify-between border-b-2 border-polish-dark">
        <div>
          <h3 className="text-sm font-mono font-bold uppercase tracking-wider">
            Maritime Repository Manifests
          </h3>
          <p className="text-[10px] text-[#E4E3E0]/70 font-mono mt-0.5">
            Path indexing bind: <code className="text-[#00FF00]">./latam_port_data/</code>
          </p>
        </div>
        <button
          onClick={startCreate}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-white text-polish-dark border-2 border-polish-dark text-xs font-mono font-bold hover:bg-[#F0EFEC] cursor-pointer transition-all active:translate-y-0.5"
        >
          <Plus size={14} /> ADD FILE
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        
        {/* Left Selector Rail */}
        <div className="w-1/3 border-r-2 border-polish-dark bg-polish-sidebar p-3 overflow-y-auto space-y-2">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className={`group flex items-center justify-between p-2.5 border transition-all cursor-pointer ${
                activeDocId === doc.id
                  ? 'bg-white text-polish-dark border-2 border-polish-dark shadow-[2px_2px_0px_0px_#141414]'
                  : 'bg-white/45 text-polish-dark border-polish-dark/40 hover:bg-white hover:text-polish-dark'
              }`}
              onClick={() => {
                setActiveDocId(doc.id);
                setIsEditing(false);
                setIsCreating(false);
              }}
            >
              <div className="flex items-center gap-2 min-w-0 pr-1">
                <FileText size={14} className="text-polish-dark shrink-0" />
                <div className="truncate text-left">
                  <div className="text-[11px] font-mono leading-tight truncate font-bold">{doc.fileName}</div>
                  <div className="text-[9.5px] opacity-70 truncate mt-0.5">{doc.title.split(' - ')[0]}</div>
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(doc.id, doc.fileName);
                }}
                className="opacity-0 group-hover:opacity-100 p-1 text-[#141414] hover:text-red-600 rounded transition-all"
                title="Delete this manifest"
              >
                <Trash2 size={13} />
              </button>
            </div>
          ))}
          {documents.length === 0 && (
            <div className="text-center py-8">
              <p className="text-xs text-polish-dark/60 font-mono">[-] No files in catalog.</p>
              <button
                onClick={startCreate}
                className="mt-3 text-[11px] font-mono font-bold text-polish-dark underline block mx-auto"
              >
                Create default record
              </button>
            </div>
          )}
        </div>

        {/* Right workspace details */}
        <div className="flex-1 bg-[#F0EFEC] flex flex-col overflow-y-auto p-5">
          {isCreating ? (
            <form onSubmit={handleCreateSubmit} className="space-y-4 flex flex-col h-full justify-between">
              <div className="space-y-3.5">
                <div className="flex justify-between items-center border-b border-polish-dark pb-2">
                  <span className="text-xs font-mono font-bold text-polish-dark uppercase tracking-wider">
                    [+] Write New Port Manifest
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsCreating(false)}
                    className="text-[11px] hover:underline font-mono text-polish-dark"
                  >
                    Cancel
                  </button>
                </div>

                {errorMessage && (
                  <div className="p-2.5 bg-rose-100 border border-rose-950 text-[11px] text-polish-dark font-mono flex items-start gap-2">
                    <AlertCircle size={14} className="mt-0.5 shrink-0 text-red-600" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-polish-dark font-mono tracking-wider mb-1">
                      File directory name
                    </label>
                    <input
                      type="text"
                      className="w-full px-2.5 py-1.5 bg-white border-2 border-polish-dark text-polish-dark text-xs font-mono focus:outline-none"
                      placeholder="e.g. peru_callao.txt"
                      value={newFileName}
                      onChange={(e) => setNewFileName(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-polish-dark font-mono tracking-wider mb-1">
                      Descriptive Title Header
                    </label>
                    <input
                      type="text"
                      className="w-full px-2.5 py-1.5 bg-white border-2 border-polish-dark text-polish-dark text-xs focus:outline-none"
                      placeholder="e.g. Callao Cargo Terminal"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-polish-dark font-mono tracking-wider mb-1">
                    Manifest content stream
                  </label>
                  <textarea
                    rows={8}
                    className="w-full p-2.5 bg-white border-2 border-polish-dark text-polish-dark text-xs focus:outline-none font-mono leading-relaxed"
                    placeholder="Enter multi-line schedules, cargo manifests, containers codes and routing logistics..."
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    required
                  />
                  <p className="text-[10px] text-polish-dark/65 mt-1 leading-normal italic font-mono">
                    Note: The title header above will automatically be written as Line 1 for indexing.
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-polish-dark flex justify-end gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsCreating(false)}
                  className="px-3 py-1.5 bg-[#D8D7D3] border-2 border-polish-dark text-polish-dark font-mono text-xs font-bold hover:bg-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-polish-dark text-polish-bg border-2 border-polish-dark font-mono text-xs font-bold hover:bg-neutral-800"
                >
                  Write Manifest
                </button>
              </div>
            </form>
          ) : activeDoc ? (
            <div className="flex flex-col h-full justify-between">
              {isEditing ? (
                <div className="space-y-4 flex flex-col h-full justify-between">
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between border-b border-polish-dark pb-2 shrink-0">
                      <div className="flex items-center gap-1.5 text-polish-dark font-bold font-mono">
                        <Edit3 size={14} />
                        <span className="text-xs uppercase tracking-wide">
                          EDITING: {activeDoc.fileName}
                        </span>
                      </div>
                      <button
                        onClick={() => setIsEditing(false)}
                        className="text-[11px] underline font-mono text-polish-dark"
                      >
                        Cancel
                      </button>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-polish-dark font-mono tracking-wider mb-1">
                        First Line title
                      </label>
                      <input
                        type="text"
                        className="w-full px-2.5 py-2 bg-white border-2 border-polish-dark text-polish-dark text-xs focus:outline-none font-mono font-bold"
                        value={editTitle}
                        onChange={(e) => {
                          setEditTitle(e.target.value);
                          const lines = editContent.split('\n');
                          lines[0] = e.target.value;
                          setEditContent(lines.join('\n'));
                        }}
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-[#141414] font-mono tracking-wider mb-1">
                        File text contents stream
                      </label>
                      <textarea
                        rows={9}
                        className="w-full p-2.5 bg-white border-2 border-polish-dark text-polish-dark text-xs focus:outline-none font-mono leading-relaxed"
                        value={editContent}
                        onChange={(e) => {
                          setEditContent(e.target.value);
                          const lines = e.target.value.split('\n');
                          if (lines[0]) {
                            setEditTitle(lines[0]);
                          }
                        }}
                      />
                    </div>
                  </div>

                  <div className="pt-3 border-t border-polish-dark flex justify-end gap-2 shrink-0">
                    <button
                      onClick={() => setIsEditing(false)}
                      className="px-3.5 py-1.5 bg-[#D8D7D3] border-2 border-polish-dark text-polish-dark font-mono text-xs font-bold hover:bg-white"
                    >
                      Discard
                    </button>
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-1 px-4 py-1.5 bg-polish-dark hover:bg-neutral-800 text-polish-bg border-2 border-[#141414] font-mono text-xs font-bold"
                    >
                      <Check size={14} /> Save & Rebuild Map
                    </button>
                  </div>
                </div>
              ) : (() => {
                const portMetadata = getPortMetadata(activeDoc);
                const allPortsMeta = documents.map(d => {
                  const meta = getPortMetadata(d);
                  return {
                    id: d.id,
                    lat: meta.lat,
                    lon: meta.lon
                  };
                });

                return (
                  <div className="flex flex-col h-full justify-between space-y-4">
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between border-b border-polish-dark pb-2">
                        <div className="min-w-0 pr-2">
                          <span className="text-[10px] text-polish-dark font-mono bg-white border border-polished shadow-[1px_1px_0px_0px_#141414] px-2 py-0.5 font-bold uppercase">
                            FILE: ./{activeDoc.fileName}
                          </span>
                          <h4 className="text-sm text-polish-dark mt-2 font-bold font-sans">
                            {activeDoc.title}
                          </h4>
                        </div>
                        <button
                          onClick={startEdit}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-[#F0EFEC] text-polish-dark border-2 border-polish-dark font-mono text-xs font-bold cursor-pointer transition-all active:translate-y-0.5"
                        >
                          <Edit3 size={12} /> EDIT STREAM
                        </button>
                      </div>

                      {/* File Text Preview Content Stream */}
                      <div className="bg-white border-2 border-polish-dark p-3 h-[135px] overflow-y-auto shadow-[inset_1.5px_1.5px_4px_rgba(20,20,20,0.06)] relative">
                        <span className="absolute top-1 right-2 text-[8px] font-mono opacity-40 uppercase tracking-widest select-none">
                          Raw stream
                        </span>
                        <pre className="text-[11px] font-mono text-polish-dark whitespace-pre-wrap leading-relaxed select-text">
                          {activeDoc.content}
                        </pre>
                      </div>

                      {/* Port Terminal Mini Dashboard (Stanford Code in Place Themed) */}
                      <div className="border-2 border-polish-dark bg-[#FFFEEB] p-3.5 rounded-none shadow-[3px_3px_0px_0px_#141414] grid grid-cols-1 md:grid-cols-12 gap-3.5 mt-2 relative">
                        <div className="absolute -top-3 left-4 bg-[#A03928] text-[#F5C344] px-2.5 py-0.5 text-[9px] font-mono font-bold border border-[#141414] uppercase tracking-wider shadow-sm select-none">
                          Terminal Locator Map & Operations Telemetry
                        </div>
                        
                        {/* Map Vector Grid */}
                        <div className="md:col-span-5 flex flex-col items-center justify-center bg-[#E9EEFC] border border-polish-dark p-2 min-h-[165px] relative overflow-hidden select-none">
                          <svg viewBox="0 0 100 120" className="w-full h-full max-h-[145px] opacity-90">
                            <defs>
                              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(20,20,20,0.08)" strokeWidth="0.5" />
                              </pattern>
                            </defs>
                            <rect width="100" height="120" fill="url(#grid)" />
                            
                            {/* Hand-drawn aesthetic lines for coastlines and coordinates reference */}
                            {/* Equator reference line */}
                            <line x1="0" y1="44" x2="100" y2="44" stroke="#D3DFFC" strokeWidth="0.75" strokeDasharray="2 2" />
                            <text x="2" y="42" fill="#3375B8" fontSize="4.5" fontFamily="monospace" opacity="0.6">EQUATOR 0°</text>

                            {/* Geographic continents shapes */}
                            {/* North America and Mexico */}
                            <path d="M 2,2 C 10,6 18,12 25,23 C 28,28 30,34 35,40 C 37,42 39,44 41,45 L 30,45 Z" fill="#E4E3E0" stroke="#CCCCCC" strokeWidth="0.5" />
                            {/* Central America bridge */}
                            <path d="M 30,45 Q 36,49 33,53 T 39,60" fill="none" stroke="#A03928" strokeWidth="0.75" strokeDasharray="2 2" />
                            
                            {/* South America mass */}
                            <path d="M 38,60 C 47,58 58,63 64,68 C 70,73 74,83 71,93 C 67,103 60,110 52,117 C 50,118 48,118 47,114 C 47,104 42,94 40,84 C 38,74 37,67 38,60 Z" fill="#FFFFFF" stroke="#A03928" strokeWidth="1" />
                            
                            {/* Shipping Lines corridors */}
                            <path d="M 40,60 Q 60,35 85,20" fill="none" stroke="#F5C344" strokeWidth="0.75" strokeDasharray="3 2" />
                            <path d="M 36,75 Q 15,80 4,88" fill="none" stroke="#3375B8" strokeWidth="0.75" strokeDasharray="3 2" />
                            <path d="M 48,112 Q 78,102 93,76" fill="none" stroke="#3375B8" strokeWidth="0.75" strokeDasharray="3 2" />

                            {/* Plot all ports pins */}
                            {allPortsMeta.map((p) => {
                              const isSelected = p.id === activeDoc.id;
                              if (!p.lat || !p.lon) return null;
                              const pos = getCoordinates(p.lat, p.lon);
                              return (
                                <g key={p.id}>
                                  {isSelected ? (
                                    <>
                                      {/* Radiating beacon ring */}
                                      <circle cx={pos.cx} cy={pos.cy} r="6.2" fill="#A03928" opacity="0.3" className="animate-pulse" />
                                      {/* Animated ping ring */}
                                      <circle cx={pos.cx} cy={pos.cy} r="10" fill="none" stroke="#A03928" strokeWidth="0.5" className="animate-ping" style={{ transformOrigin: `${pos.cx}px ${pos.cy}px` }} />
                                      {/* Outer gold ring */}
                                      <circle cx={pos.cx} cy={pos.cy} r="3.2" fill="#A03928" stroke="#F5C344" strokeWidth="0.75" />
                                      {/* Inner core */}
                                      <circle cx={pos.cx} cy={pos.cy} r="1" fill="#FFFFFF" />
                                    </>
                                  ) : (
                                    /* Non-active ports are subtle blue status beads */
                                    <circle cx={pos.cx} cy={pos.cy} r="1.3" fill="#3375B8" opacity={0.65} />
                                  )}
                                </g>
                              );
                            })}
                            
                            {/* Small Compass */}
                            <g transform="translate(14, 106)" className="opacity-70">
                              <circle r="6" fill="none" stroke="#141414" strokeWidth="0.5" />
                              <line x1="0" y1="-6" x2="0" y2="6" stroke="#141414" strokeWidth="0.5" />
                              <line x1="-6" y1="0" x2="6" y2="0" stroke="#141414" strokeWidth="0.5" />
                              <path d="M 0,-6 L 1.5,0 L 0,0 Z" fill="#A03928" />
                              <path d="M 0,6 L -1.5,0 L 0,0 Z" fill="#3375B8" />
                              <text x="-1.5" y="-7.5" fontSize="4" fontWeight="bold" fontFamily="monospace">N</text>
                            </g>
                          </svg>
                          <div className="text-[8px] font-mono text-center text-polish-dark/80 mt-1 select-none flex items-center gap-1.5 bg-white px-1.5 py-0.5 border border-polish-dark rounded-sm">
                            <span className="w-1.5 h-1.5 bg-[#A03928] rounded-full animate-ping"></span>
                            <span>GPS: {portMetadata.lat.toFixed(2)}°, {portMetadata.lon.toFixed(2)}°</span>
                          </div>
                        </div>

                        {/* Specs Operational details */}
                        <div className="md:col-span-7 flex flex-col justify-between space-y-2">
                          <div className="grid grid-cols-2 gap-2 text-[10.5px]">
                            <div className="bg-white p-2 border border-polish-dark">
                              <span className="block text-[8px] font-mono uppercase text-polish-dark/50">Host Sovereign</span>
                              <span className="font-bold text-[#A03928] font-sans flex items-center gap-1">
                                {portMetadata.flag} {portMetadata.country}
                              </span>
                            </div>
                            <div className="bg-[#E9EEFC] p-2 border border-polish-dark">
                              <span className="block text-[8px] font-mono uppercase text-polish-dark/50">Capacity Class</span>
                              <span className="font-bold text-[#3375B8] uppercase font-mono text-[9px] truncate block">
                                {portMetadata.category}
                              </span>
                            </div>
                            <div className="bg-white p-2 border border-polish-dark col-span-2">
                              <span className="block text-[8px] font-mono uppercase text-polish-dark/50">Corporate Concessionary</span>
                              <span className="font-bold text-polish-dark font-sans truncate block text-[10px]">
                                {portMetadata.concessionary}
                              </span>
                            </div>
                          </div>

                          {/* Linear Bar Chart for Trade Flow Capacity */}
                          <div className="bg-white p-2 border border-polish-dark font-sans text-xs">
                            <div className="flex justify-between items-center text-[9.5px] uppercase font-mono font-bold text-polish-dark mb-1">
                              <span>S.U. Logistics Flow Stress</span>
                              <span className="text-[#A03928]">{portMetadata.capacityScore}% Rating</span>
                            </div>
                            <div className="w-full bg-[#E4E3E0] h-2 border border-polish-dark overflow-hidden flex">
                              <div className="bg-[#A03928]" style={{ width: `${portMetadata.capacityScore * 0.6}%` }} />
                              <div className="bg-[#F5C344]" style={{ width: `${portMetadata.capacityScore * 0.25}%` }} />
                              <div className="bg-[#3375B8]" style={{ width: `${portMetadata.capacityScore * 0.15}%` }} />
                            </div>
                            <div className="flex items-center gap-3.5 text-[8.5px] uppercase font-mono text-polish-dark/60 mt-1">
                              <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-[#A03928]" /> Ex</span>
                              <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-[#F5C344]" /> Trans</span>
                              <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-[#3375B8]" /> Logistics</span>
                            </div>
                          </div>

                          {/* Connected Carriers */}
                          <div className="bg-white p-2 border border-polish-dark text-[10px]">
                            <span className="block text-[8px] font-mono uppercase text-[#141414]/50 mb-1 leading-none">Connecting Freight Alliances</span>
                            <div className="flex flex-wrap gap-1">
                              {portMetadata.carriers.map((c) => (
                                <span key={c} className="text-[8.5px] font-mono font-bold bg-[#E9EEFC] text-[#3375B8] border border-[#3375B8]/20 px-1 py-0.5 rounded-sm">
                                  {c}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                      </div>

                    </div>

                    <div className="pt-2 border-t border-polish-dark flex justify-between items-center text-[10px] text-polish-dark/70 font-mono select-none shrink-0">
                      <div>
                        Words: <span className="font-bold text-polish-dark">{activeDoc.content.split(/\s+/).filter(Boolean).length}</span>
                      </div>
                      <div>
                        Characters: <span className="font-bold text-polish-dark">{activeDoc.content.length}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[#A03928] font-mono font-bold uppercase text-[9px] tracking-wider bg-[#F5C344]/35 border border-[#A03928]/35 px-1.5 py-0.5 rounded">
                        <span className="w-1.5 h-1.5 bg-[#141414] rounded-full animate-bounce"></span>
                        <span>STANFORD LIVE CAP LINKED</span>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-polish-dark/50 py-20">
              <FileText size={48} className="text-polish-dark/30 mb-3" />
              <p className="text-xs font-mono">Select or write a logistics manifest document to index.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
