import type { NextConfig } from "next";
import { INSCRICOES_STATUS, LISTA_ESPERA_ID } from "./app/mentoria/config";

const nextConfig: NextConfig = {
    turbopack: {
        root: __dirname,
    },
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "i.ytimg.com",
            },
        ],
    },
    async redirects() {
        return [
            {
                source: "/mentoria-tds",
                destination: "/mentoria",
                permanent: true,
            },
            // Endereço antigo da lista de espera. Temporário porque o destino muda com as inscrições.
            {
                source: "/mentoria/inscricoesencerradas",
                destination: INSCRICOES_STATUS === "aberta" ? "/mentoria" : `/mentoria#${LISTA_ESPERA_ID}`,
                permanent: false,
            },
        ];
    },
};

export default nextConfig;
