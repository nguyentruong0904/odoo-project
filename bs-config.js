module.exports = {
    proxy: 'localhost:8069',
    files: [
        'addons/tatd/static/**/*.{js,css,scss}',
        'addons/tatd/views/**/*.xml',
        'addons/tatd/**/*.py',
    ],
    port: 3000,
    open: false,
    notify: false,
    reloadDelay: 0,
    injectChanges: false,
    reloadOnRestart: true,
    ghostMode: {
        clicks: false,
        forms: false,
        scroll: false,
    },
    logLevel: 'info',
    logPrefix: 'TATD',
};
