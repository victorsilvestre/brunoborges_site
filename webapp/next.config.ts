import type { NextConfig } from "next";
import { LISTA_ESPERA_ID, MARATONA, MENTORIA } from "./site.config";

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
            // Sem maratona no ar, a página dela leva para a mentoria.
            ...(MARATONA.noAr ? [] : [{ source: "/maratona", destination: "/mentoria", permanent: false }]),
            {
                source: "/mentoria-tds",
                destination: "/mentoria",
                permanent: true,
            },
            // Endereço antigo da lista de espera. Temporário porque o destino muda com as inscrições.
            {
                source: "/mentoria/inscricoesencerradas",
                destination: MENTORIA.inscricoes === "aberta" ? "/mentoria" : `/mentoria#${LISTA_ESPERA_ID}`,
                permanent: false,
            },
        ];
    },
};

export default nextConfig;
