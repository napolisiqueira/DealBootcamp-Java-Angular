type heroi = {
    name: string;
    vulgo: string;
};

const pessoa: heroi = {
    name: "Bruce Wayne",
    vulgo: "Batman"
};

const printar = (obj: heroi): string => {
    return `Nome: ${obj.name}, Vulgo: ${obj.vulgo}`;
}

printar(pessoa)