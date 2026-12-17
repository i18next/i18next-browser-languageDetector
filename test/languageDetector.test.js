const expect = require('expect.js');
const i18next = require('i18next');
const LanguageDetector = require('../dist/cjs/i18nextBrowserLanguageDetector.js');

i18next.init();

describe('language detector', () => {
  const ld = new LanguageDetector(i18next.services, {
    order: [
      'subdomain',
      'querystring',
      'path',
      'cookie',
      'sessionStorage',
      'localStorage',
      'navigator',
      'htmlTag'
    ]
  });

  describe('cookie', () => {
    it('keeps the domain and expiry local to each detector', () => {
      global.document = { cookie: '' };
      const cookieOptions = { path: '/app' };
      const first = new LanguageDetector(i18next.services, {
        cookieOptions, cookieMinutes: 10, cookieDomain: 'example.com'
      });
      const second = new LanguageDetector(i18next.services, { cookieOptions });

      first.cacheUserLanguage('it', ['cookie']);
      expect(global.document.cookie).to.contain('Domain=example.com');
      expect(global.document.cookie).to.contain('Expires=');
      second.cacheUserLanguage('fr', ['cookie']);
      expect(global.document.cookie).to.be('i18next=fr; Path=/app');
    });

    it('detect', () => {
      global.document = {
        cookie: 'i18next=de'
      };
      const lng = ld.detect();
      expect(lng).to.contain('de');
    });

    it('cacheUserLanguage', () => {
      global.document = {
        cookie: 'my=cookie'
      };
      ld.cacheUserLanguage('it', ['cookie']);
      expect(global.document.cookie).to.match(/i18next=it/);
      expect(global.document.cookie).to.match(/Path=\//);
      // expect(global.document.cookie).to.match(/my=cookie/)
    });
  });

  describe('path', () => {
    it('detect', () => {
      global.window = {
        location: {
          pathname: '/fr/some/route',
          search: ''
        }
      };
      const lng = ld.detect();
      expect(lng).to.contain('fr');
    });

    it('detect region with digits', () => {
      global.window = {
        location: {
          pathname: '/es-419/some/route',
          search: ''
        }
      };
      const lng = ld.detect();
      expect(lng).to.contain('es-419');
    });
  });

  describe('querystring', () => {
    it('detect', () => {
      global.window = {
        location: {
          pathname: '/fr/some/route',
          search: '?lng=de'
        }
      };
      const lng = ld.detect();
      expect(lng).to.contain('de');
    });
  });

  describe('querystring (fragment)', () => {
    it('detect', () => {
      global.window = {
        location: {
          pathname: '/fr/some/route',
          hash: '#/something?lng=de',
          search: ''
        }
      };
      const lng = ld.detect();
      expect(lng).to.contain('de');
    });
  });

  describe('hash', () => {
    const ldH = new LanguageDetector(i18next.services, {
      order: [
        'hash'
      ],
      lookupHash: 'lng',
      lookupFromHashIndex: 0
    });
    it('detect via lookupHash', () => {
      global.window = {
        location: {
          pathname: '/fr/some/route',
          hash: '#lng=pt'
        }
      };
      const lng = ldH.detect();
      expect(lng).to.contain('pt');
    });
    it('detect via lookupFromHashIndex', () => {
      global.window = {
        location: {
          pathname: '/fr/some/route',
          hash: '#/es'
        }
      };
      const lng = ldH.detect();
      expect(lng).to.contain('es');
    });
    it('ignores paths in the hash query when looking up a language by index', () => {
      const detector = new LanguageDetector(i18next.services, {
        order: ['hash'],
        lookupFromHashIndex: 1
      });
      global.window = { location: { hash: '#/app?next=/fr' } };
      expect(detector.detect()).to.eql([]);
      global.window.location.hash = '#/app/de?next=/fr';
      expect(detector.detect()).to.eql(['de']);
    });
    it('detect region with digits via lookupFromHashIndex', () => {
      global.window = {
        location: {
          pathname: '/fr/some/route',
          hash: '#/es-419'
        }
      };
      const lng = ldH.detect();
      expect(lng).to.contain('es-419');
    });
  });

  describe('subdomain', () => {
    it('detects the configured subdomain index', () => {
      const indexedDetector = new LanguageDetector(i18next.services, {
        order: ['subdomain'],
        lookupFromSubdomainIndex: 1
      });
      global.window = {
        location: { hostname: 'dev.en.example.com' }
      };
      expect(indexedDetector.detect()).to.contain('en');
    });

    it('detects hyphenated language tags', () => {
      for (const tag of ['pt-BR', 'zh-Hans-CN', 'es-419', 'sr-Latn']) {
        global.window = {
          location: {
            hostname: `${tag}.example.com`,
            pathname: '/',
            search: ''
          }
        };
        expect(ld.detect()).to.contain(tag);
      }
    });

    it('does not take other subdomains for a language', () => {
      for (const label of ['staging', 'preview-123', 'myapp-git-feature-team']) {
        global.window = {
          location: {
            hostname: `${label}.example.com`,
            pathname: '/',
            search: ''
          }
        };
        expect(ld.detect()).not.to.contain(label);
      }
    });

    it('detect', () => {
      global.window = {
        location: {
          hostname: 'es.foot-print-on-the-moon-1968.org',
          href: 'http://es.foot-print-on-the-moon-1968.org/fr/some/route',
          pathname: '/fr/some/route',
          hash: '#/something?lng=de',
          search: '?lng=de'
        }
      };
      const lng = ld.detect();
      expect(lng).to.contain('es');
    });
  });
});

describe('language detector (ISO 15897 locales)', () => {
  const ld = new LanguageDetector(i18next.services, {
    order: [
      'subdomain',
      'querystring',
      'path',
      'cookie',
      'sessionStorage',
      'localStorage',
      'navigator',
      'htmlTag'
    ],
    convertDetectedLanguage: 'Iso15897'
  });

  describe('cookie', () => {
    it('detect', () => {
      global.document = {
        cookie: 'i18next=de-CH'
      };
      const lng = ld.detect();
      expect(lng).to.contain('de_CH');
    });

    it('cacheUserLanguage', () => {
      global.document = {
        cookie: 'my=cookie'
      };
      ld.cacheUserLanguage('it_IT', ['cookie']);
      expect(global.document.cookie).to.match(/i18next=it_IT/);
      expect(global.document.cookie).to.match(/Path=\//);
      // expect(global.document.cookie).to.match(/my=cookie/)
    });
  });

  describe('path', () => {
    it('detect', () => {
      global.window = {
        location: {
          pathname: '/fr-FR/some/route',
          search: ''
        }
      };
      const lng = ld.detect();
      expect(lng).to.contain('fr_FR');
    });
  });

  describe('querystring', () => {
    it('detect', () => {
      global.window = {
        location: {
          pathname: '/fr-FR/some/route',
          search: '?lng=de-CH'
        }
      };
      const lng = ld.detect();
      expect(lng).to.contain('de_CH');
    });
  });

  describe('querystring (fragment)', () => {
    it('detect', () => {
      global.window = {
        location: {
          pathname: '/fr-FR/some/route',
          hash: '#/something?lng=de-CH',
          search: ''
        }
      };
      const lng = ld.detect();
      expect(lng).to.contain('de_CH');
    });
  });
});

describe('language detector (with xss filter)', () => {
  const ld = new LanguageDetector(i18next.services, {
    order: [
      'cookie',
      'path'
    ]
  });

  it('detect', () => {
    global.document = {
      cookie: 'i18next=de-"><script>alert(\'xss\')</script>'
    };
    global.window = {
      location: {
        pathname: '/fr-CH/some/route',
        search: ''
      }
    };
    const lngs = ld.detect();
    expect(lngs).to.eql(['fr-CH']);
  });
});

describe('language detector (language code shape)', () => {
  const ld = new LanguageDetector(i18next.services, {
    order: ['querystring', 'cookie']
  });

  // values the XSS patterns let through: they are not language codes, and an app may put the
  // detected language into `<html lang="...">`
  ['<b>x</b>', '" onmouseover="x()', 'en US', '../de', '__proto__'].forEach((value) => {
    it(`skips ${JSON.stringify(value)} and uses the next detector`, () => {
      global.window = { location: { search: `?lng=${encodeURIComponent(value)}`, hash: '' } };
      global.document = { cookie: 'i18next=de' };
      expect(ld.detect()).to.eql(['de']);
    });
  });

  it('keeps codes in any common format', () => {
    global.window = { location: { search: '?lng=sr@latin', hash: '' } };
    global.document = { cookie: 'i18next=en_US' };
    expect(ld.detect()).to.eql(['sr@latin', 'en_US']);
  });

  it('reads back a language it cached in a cookie', () => {
    global.window = { location: { search: '', hash: '' } };
    global.document = {};
    ld.cacheUserLanguage('sr@latin', ['cookie']);
    global.document = { cookie: global.document.cookie.split(';')[0] };
    expect(ld.detect()).to.eql(['sr@latin']);
  });

  // `URLSearchParams` and `encodeURIComponent` write `@` as `%40`
  it('decodes the language in the query string, the fragment and the hash', () => {
    const ldHash = new LanguageDetector(i18next.services, { order: ['hash'], lookupHash: 'lng' });
    global.document = { cookie: '' };
    global.window = { location: { search: '?lng=sr%40latin', hash: '' } };
    expect(ld.detect()).to.eql(['sr@latin']);
    global.window = { location: { search: '', hash: '#/x?lng=ca%40valencia' } };
    expect(ld.detect()).to.eql(['ca@valencia']);
    global.window = { location: { search: '', hash: '#lng=sr%40latin' } };
    expect(ldHash.detect()).to.eql(['sr@latin']);
  });

  it('skips a value that is not valid percent-encoding', () => {
    global.window = { location: { search: '?lng=%E0%A4%A', hash: '' } };
    global.document = { cookie: 'i18next=de' };
    expect(ld.detect()).to.eql(['de']);
  });
});
