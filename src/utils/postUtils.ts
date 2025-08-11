export const getPostColorFromCategory = (category: string) => {
    switch (category) {
        case "Comunidad":
            return "cyan";
        case "Inspiracion":
            return "lime";
        case "Filosofia":
            return "sky";
        default:
            return "indigo";
    }
}