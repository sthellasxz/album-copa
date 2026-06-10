import { Sticker } from '@/types/sticker';

// Função para gerar avatar com iniciais do jogador
const getAvatarUrl = (name: string, country: string) => {
  // Pega as iniciais do nome (primeiras letras)
  const initials = name
    .split(' ')
    .map(word => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  
  // Cores diferentes por país
  const colors: {[key: string]: string} = {
    "Brasil": "2d5a2c",
    "Argentina": "75aadb", 
    "Portugal": "c8102e",
    "França": "0055a4",
    "Inglaterra": "c8102e",
    "Alemanha": "000000",
    "Espanha": "c60b1e",
    "Holanda": "ff7900",
    "Bélgica": "fdda24",
    "Croácia": "1a5c9e",
    "Uruguai": "5c9beb",
    "Senegal": "00853f",
    "México": "006847",
    "Polônia": "dc143c",
    "Japão": "bc002d",
    "Gana": "c8102e",
    "Camarões": "007a5e",
    "Sérvia": "c8102e",
    "Suíça": "da291c",
    "Dinamarca": "c8102e",
    "EUA": "002664",
    "Coreia do Sul": "cd2e3a",
    "Marrocos": "c1272d"
  };
  
  const bgColor = colors[country] || "2d5a2c";
  return `https://ui-avatars.com/api/?name=${initials}&background=${bgColor}&color=fff&size=200&bold=true&length=2&fontsize=80`;
};

// Função para pegar bandeira do país
const getFlagUrl = (country: string) => {
  const flags: {[key: string]: string} = {
    "Brasil": "https://flagcdn.com/w80/br.png",
    "Argentina": "https://flagcdn.com/w80/ar.png",
    "Portugal": "https://flagcdn.com/w80/pt.png",
    "França": "https://flagcdn.com/w80/fr.png",
    "Inglaterra": "https://flagcdn.com/w80/gb.png",
    "Alemanha": "https://flagcdn.com/w80/de.png",
    "Espanha": "https://flagcdn.com/w80/es.png",
    "Holanda": "https://flagcdn.com/w80/nl.png",
    "Bélgica": "https://flagcdn.com/w80/be.png",
    "Croácia": "https://flagcdn.com/w80/hr.png",
    "Uruguai": "https://flagcdn.com/w80/uy.png",
    "Senegal": "https://flagcdn.com/w80/sn.png",
    "México": "https://flagcdn.com/w80/mx.png",
    "Polônia": "https://flagcdn.com/w80/pl.png",
    "Japão": "https://flagcdn.com/w80/jp.png",
    "Gana": "https://flagcdn.com/w80/gh.png",
    "Camarões": "https://flagcdn.com/w80/cm.png",
    "Sérvia": "https://flagcdn.com/w80/rs.png",
    "Suíça": "https://flagcdn.com/w80/ch.png",
    "Dinamarca": "https://flagcdn.com/w80/dk.png",
    "EUA": "https://flagcdn.com/w80/us.png",
    "Coreia do Sul": "https://flagcdn.com/w80/kr.png",
    "Marrocos": "https://flagcdn.com/w80/ma.png"
  };
  return flags[country] || "https://flagcdn.com/w80/unknown.png";
};

export const mockStickers: Sticker[] = [
  // BRASIL - Grupo G
  { id: 1, name: "Neymar Jr", country: "Brasil", photo: getAvatarUrl("Neymar Jr", "Brasil"), collected: false, group: "Grupo G", rarity: "brilhante" },
  { id: 2, name: "Vinicius Jr", country: "Brasil", photo: getAvatarUrl("Vinicius Jr", "Brasil"), collected: false, group: "Grupo G", rarity: "brilhante" },
  { id: 3, name: "Rodrygo", country: "Brasil", photo: getAvatarUrl("Rodrygo", "Brasil"), collected: false, group: "Grupo G", rarity: "rara" },
  { id: 4, name: "Richarlison", country: "Brasil", photo: getAvatarUrl("Richarlison", "Brasil"), collected: false, group: "Grupo G", rarity: "rara" },
  { id: 5, name: "Alisson Becker", country: "Brasil", photo: getAvatarUrl("Alisson", "Brasil"), collected: false, group: "Grupo G", rarity: "comum" },
  { id: 6, name: "Marquinhos", country: "Brasil", photo: getAvatarUrl("Marquinhos", "Brasil"), collected: false, group: "Grupo G", rarity: "comum" },

  // ARGENTINA - Grupo C
  { id: 7, name: "Lionel Messi", country: "Argentina", photo: getAvatarUrl("Messi", "Argentina"), collected: false, group: "Grupo C", rarity: "brilhante" },
  { id: 8, name: "Angel Di Maria", country: "Argentina", photo: getAvatarUrl("Di Maria", "Argentina"), collected: false, group: "Grupo C", rarity: "rara" },
  { id: 9, name: "Lautaro Martinez", country: "Argentina", photo: getAvatarUrl("Lautaro", "Argentina"), collected: false, group: "Grupo C", rarity: "rara" },
  { id: 10, name: "Julian Alvarez", country: "Argentina", photo: getAvatarUrl("Alvarez", "Argentina"), collected: false, group: "Grupo C", rarity: "comum" },
  { id: 11, name: "Enzo Fernandez", country: "Argentina", photo: getAvatarUrl("Enzo", "Argentina"), collected: false, group: "Grupo C", rarity: "comum" },
  { id: 12, name: "Alexis Mac Allister", country: "Argentina", photo: getAvatarUrl("Mac", "Argentina"), collected: false, group: "Grupo C", rarity: "comum" },

  // PORTUGAL - Grupo H
  { id: 13, name: "Cristiano Ronaldo", country: "Portugal", photo: getAvatarUrl("CR7", "Portugal"), collected: false, group: "Grupo H", rarity: "brilhante" },
  { id: 14, name: "Bruno Fernandes", country: "Portugal", photo: getAvatarUrl("Bruno", "Portugal"), collected: false, group: "Grupo H", rarity: "rara" },
  { id: 15, name: "Bernardo Silva", country: "Portugal", photo: getAvatarUrl("Bernardo", "Portugal"), collected: false, group: "Grupo H", rarity: "rara" },
  { id: 16, name: "Joao Felix", country: "Portugal", photo: getAvatarUrl("Felix", "Portugal"), collected: false, group: "Grupo H", rarity: "comum" },
  { id: 17, name: "Ruben Dias", country: "Portugal", photo: getAvatarUrl("Dias", "Portugal"), collected: false, group: "Grupo H", rarity: "comum" },

  // FRANÇA - Grupo D
  { id: 18, name: "Kylian Mbappé", country: "França", photo: getAvatarUrl("Mbappe", "França"), collected: false, group: "Grupo D", rarity: "brilhante" },
  { id: 19, name: "Antoine Griezmann", country: "França", photo: getAvatarUrl("Griezmann", "França"), collected: false, group: "Grupo D", rarity: "rara" },
  { id: 20, name: "Olivier Giroud", country: "França", photo: getAvatarUrl("Giroud", "França"), collected: false, group: "Grupo D", rarity: "comum" },
  { id: 21, name: "Aurelien Tchouameni", country: "França", photo: getAvatarUrl("Tchouameni", "França"), collected: false, group: "Grupo D", rarity: "comum" },
  { id: 22, name: "Jules Kounde", country: "França", photo: getAvatarUrl("Kounde", "França"), collected: false, group: "Grupo D", rarity: "comum" },

  // INGLATERRA - Grupo B
  { id: 23, name: "Harry Kane", country: "Inglaterra", photo: getAvatarUrl("Kane", "Inglaterra"), collected: false, group: "Grupo B", rarity: "brilhante" },
  { id: 24, name: "Bukayo Saka", country: "Inglaterra", photo: getAvatarUrl("Saka", "Inglaterra"), collected: false, group: "Grupo B", rarity: "rara" },
  { id: 25, name: "Phil Foden", country: "Inglaterra", photo: getAvatarUrl("Foden", "Inglaterra"), collected: false, group: "Grupo B", rarity: "rara" },
  { id: 26, name: "Marcus Rashford", country: "Inglaterra", photo: getAvatarUrl("Rashford", "Inglaterra"), collected: false, group: "Grupo B", rarity: "comum" },
  { id: 27, name: "Jude Bellingham", country: "Inglaterra", photo: getAvatarUrl("Bellingham", "Inglaterra"), collected: false, group: "Grupo B", rarity: "brilhante" },

  // ALEMANHA - Grupo E
  { id: 28, name: "Joshua Kimmich", country: "Alemanha", photo: getAvatarUrl("Kimmich", "Alemanha"), collected: false, group: "Grupo E", rarity: "rara" },
  { id: 29, name: "Thomas Muller", country: "Alemanha", photo: getAvatarUrl("Muller", "Alemanha"), collected: false, group: "Grupo E", rarity: "rara" },
  { id: 30, name: "Jamal Musiala", country: "Alemanha", photo: getAvatarUrl("Musiala", "Alemanha"), collected: false, group: "Grupo E", rarity: "brilhante" },
  { id: 31, name: "Kai Havertz", country: "Alemanha", photo: getAvatarUrl("Havertz", "Alemanha"), collected: false, group: "Grupo E", rarity: "comum" },
  { id: 32, name: "Manuel Neuer", country: "Alemanha", photo: getAvatarUrl("Neuer", "Alemanha"), collected: false, group: "Grupo E", rarity: "comum" },

  // ESPANHA - Grupo E
  { id: 33, name: "Pedri", country: "Espanha", photo: getAvatarUrl("Pedri", "Espanha"), collected: false, group: "Grupo E", rarity: "brilhante" },
  { id: 34, name: "Gavi", country: "Espanha", photo: getAvatarUrl("Gavi", "Espanha"), collected: false, group: "Grupo E", rarity: "rara" },
  { id: 35, name: "Alvaro Morata", country: "Espanha", photo: getAvatarUrl("Morata", "Espanha"), collected: false, group: "Grupo E", rarity: "comum" },
  { id: 36, name: "Ferran Torres", country: "Espanha", photo: getAvatarUrl("Torres", "Espanha"), collected: false, group: "Grupo E", rarity: "comum" },
  { id: 37, name: "Rodri", country: "Espanha", photo: getAvatarUrl("Rodri", "Espanha"), collected: false, group: "Grupo E", rarity: "rara" },

  // HOLANDA - Grupo A
  { id: 38, name: "Virgil van Dijk", country: "Holanda", photo: getAvatarUrl("Van Dijk", "Holanda"), collected: false, group: "Grupo A", rarity: "rara" },
  { id: 39, name: "Frenkie de Jong", country: "Holanda", photo: getAvatarUrl("De Jong", "Holanda"), collected: false, group: "Grupo A", rarity: "rara" },
  { id: 40, name: "Cody Gakpo", country: "Holanda", photo: getAvatarUrl("Gakpo", "Holanda"), collected: false, group: "Grupo A", rarity: "comum" },
  { id: 41, name: "Memphis Depay", country: "Holanda", photo: getAvatarUrl("Depay", "Holanda"), collected: false, group: "Grupo A", rarity: "comum" },
  { id: 42, name: "Matthijs de Ligt", country: "Holanda", photo: getAvatarUrl("De Ligt", "Holanda"), collected: false, group: "Grupo A", rarity: "comum" },

  // BÉLGICA - Grupo F
  { id: 43, name: "Kevin De Bruyne", country: "Bélgica", photo: getAvatarUrl("De Bruyne", "Bélgica"), collected: false, group: "Grupo F", rarity: "brilhante" },
  { id: 44, name: "Romelu Lukaku", country: "Bélgica", photo: getAvatarUrl("Lukaku", "Bélgica"), collected: false, group: "Grupo F", rarity: "rara" },
  { id: 45, name: "Eden Hazard", country: "Bélgica", photo: getAvatarUrl("Hazard", "Bélgica"), collected: false, group: "Grupo F", rarity: "rara" },
  { id: 46, name: "Youri Tielemans", country: "Bélgica", photo: getAvatarUrl("Tielemans", "Bélgica"), collected: false, group: "Grupo F", rarity: "comum" },

  // CROÁCIA - Grupo F
  { id: 47, name: "Luka Modric", country: "Croácia", photo: getAvatarUrl("Modric", "Croácia"), collected: false, group: "Grupo F", rarity: "brilhante" },
  { id: 48, name: "Ivan Perisic", country: "Croácia", photo: getAvatarUrl("Perisic", "Croácia"), collected: false, group: "Grupo F", rarity: "comum" },
  { id: 49, name: "Mateo Kovacic", country: "Croácia", photo: getAvatarUrl("Kovacic", "Croácia"), collected: false, group: "Grupo F", rarity: "comum" },

  // URUGUAI - Grupo H
  { id: 50, name: "Federico Valverde", country: "Uruguai", photo: getAvatarUrl("Valverde", "Uruguai"), collected: false, group: "Grupo H", rarity: "brilhante" },
  { id: 51, name: "Luis Suarez", country: "Uruguai", photo: getAvatarUrl("Suarez", "Uruguai"), collected: false, group: "Grupo H", rarity: "rara" },
  { id: 52, name: "Edinson Cavani", country: "Uruguai", photo: getAvatarUrl("Cavani", "Uruguai"), collected: false, group: "Grupo H", rarity: "comum" },

  // SENEGAL - Grupo A
  { id: 53, name: "Sadio Mané", country: "Senegal", photo: getAvatarUrl("Mane", "Senegal"), collected: false, group: "Grupo A", rarity: "brilhante" },
  { id: 54, name: "Kalidou Koulibaly", country: "Senegal", photo: getAvatarUrl("Koulibaly", "Senegal"), collected: false, group: "Grupo A", rarity: "comum" },

  // JAPÃO - Grupo E
  { id: 55, name: "Takefusa Kubo", country: "Japão", photo: getAvatarUrl("Kubo", "Japão"), collected: false, group: "Grupo E", rarity: "rara" },
  { id: 56, name: "Daichi Kamada", country: "Japão", photo: getAvatarUrl("Kamada", "Japão"), collected: false, group: "Grupo E", rarity: "comum" },

  // COREIA DO SUL - Grupo H
  { id: 57, name: "Son Heung-min", country: "Coreia do Sul", photo: getAvatarUrl("Son", "Coreia do Sul"), collected: false, group: "Grupo H", rarity: "brilhante" },
  { id: 58, name: "Kim Min-jae", country: "Coreia do Sul", photo: getAvatarUrl("Kim", "Coreia do Sul"), collected: false, group: "Grupo H", rarity: "comum" },

  // MARROCOS - Grupo F
  { id: 59, name: "Hakim Ziyech", country: "Marrocos", photo: getAvatarUrl("Ziyech", "Marrocos"), collected: false, group: "Grupo F", rarity: "rara" },
  { id: 60, name: "Achraf Hakimi", country: "Marrocos", photo: getAvatarUrl("Hakimi", "Marrocos"), collected: false, group: "Grupo F", rarity: "brilhante" },

  // MÉXICO - Grupo C
  { id: 61, name: "Hirving Lozano", country: "México", photo: getAvatarUrl("Lozano", "México"), collected: false, group: "Grupo C", rarity: "rara" },
  { id: 62, name: "Raul Jimenez", country: "México", photo: getAvatarUrl("Jimenez", "México"), collected: false, group: "Grupo C", rarity: "comum" },

  // POLÔNIA - Grupo C
  { id: 63, name: "Robert Lewandowski", country: "Polônia", photo: getAvatarUrl("Lewandowski", "Polônia"), collected: false, group: "Grupo C", rarity: "brilhante" },
  { id: 64, name: "Piotr Zielinski", country: "Polônia", photo: getAvatarUrl("Zielinski", "Polônia"), collected: false, group: "Grupo C", rarity: "comum" },

  // SUÍÇA - Grupo G
  { id: 65, name: "Granit Xhaka", country: "Suíça", photo: getAvatarUrl("Xhaka", "Suíça"), collected: false, group: "Grupo G", rarity: "rara" },
  { id: 66, name: "Xherdan Shaqiri", country: "Suíça", photo: getAvatarUrl("Shaqiri", "Suíça"), collected: false, group: "Grupo G", rarity: "comum" },
];

// Exportar bandeiras para usar no app
export const getFlagForCountry = (country: string): string => {
  const flags: {[key: string]: string} = {
    "Brasil": "https://flagcdn.com/w80/br.png",
    "Argentina": "https://flagcdn.com/w80/ar.png",
    "Portugal": "https://flagcdn.com/w80/pt.png",
    "França": "https://flagcdn.com/w80/fr.png",
    "Inglaterra": "https://flagcdn.com/w80/gb.png",
    "Alemanha": "https://flagcdn.com/w80/de.png",
    "Espanha": "https://flagcdn.com/w80/es.png",
    "Holanda": "https://flagcdn.com/w80/nl.png",
    "Bélgica": "https://flagcdn.com/w80/be.png",
    "Croácia": "https://flagcdn.com/w80/hr.png",
    "Uruguai": "https://flagcdn.com/w80/uy.png",
    "Senegal": "https://flagcdn.com/w80/sn.png",
    "México": "https://flagcdn.com/w80/mx.png",
    "Polônia": "https://flagcdn.com/w80/pl.png",
    "Japão": "https://flagcdn.com/w80/jp.png",
    "Coreia do Sul": "https://flagcdn.com/w80/kr.png",
    "Marrocos": "https://flagcdn.com/w80/ma.png",
    "Suíça": "https://flagcdn.com/w80/ch.png"
  };
  return flags[country] || "https://flagcdn.com/w80/unknown.png";
};