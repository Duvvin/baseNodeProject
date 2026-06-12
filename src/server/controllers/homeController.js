exports.homePage = (req, res) => {
    res.render('index', {
        titulo: 'Esté é meu titulo',
        descricao: 'Esta é minha descricao'
    });
    return;
}