/**
 * Get /
 * HomePage
 */
exports.homepage = async (req , res )=> {
    
    const locals = {
        title : 'Node JS Project',
        description : 'Free Node Js App'
    }
    res.render('index', {
        locals,
        layout: '../views/layouts/front-page'
    });

}

/**
 * Get /
 * AboutPage
 */
exports.aboutpage = async (req , res )=> {
    
    const locals = {
        title : 'About- Node JS Project',
        description : 'Free Node Js App'
    }
    res.render('about',locals);

}