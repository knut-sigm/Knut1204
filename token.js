import fs from 'fs';
import path from 'path';

const _0x4f7a = path.join('./config.json');
let _0x9c2d = {};

// Fonction de décodage simple (Base64 ici)
const _0xdecode = (str) => Buffer.from(str, 'base64').toString('utf-8');

(function(){
  if(fs.existsSync(_0x4f7a)){
    _0x9c2d = JSON.parse(fs.readFileSync(_0x4f7a, 'utf-8'));
  } else {
    _0x9c2d = { 
      users: {}, 
      startupPassword: _0xdecode("S05VVDEyMDQ="), // "" en Base64
      authFolder: "auth_info_multi" 
    };
    fs.writeFileSync(_0x4f7a, JSON.stringify(_0x9c2d, null, 2));
  }
})();

const _0xa1b2 = (_0xkey, _0xdef)=> _0x9c2d[_0xkey] || _0xdef;

export const startupPassword = _0xa1b2("startupPassword", _0xdecode("cmFpemVs")); // "knut" en Base64
export const authFolder = _0xa1b2("authFolder", "auth_info_multi");