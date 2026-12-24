import {getWallets} from '@wallet-standard/app';
import {registerMwa,createDefaultAuthorizationCache,createDefaultChainSelector,createDefaultWalletNotFoundHandler} from '@solana-mobile/wallet-standard-mobile';
// Connect only. This file never requests a signature or a transaction.
export function createWallet(){
  registerMwa({appIdentity:{name:'Trading Codex Academy',uri:new URL('.',location.href).href,icon:'icon-512.png'},authorizationCache:createDefaultAuthorizationCache(),chains:['solana:mainnet'],chainSelector:createDefaultChainSelector(),onWalletNotFound:createDefaultWalletNotFoundHandler()});
  const api=getWallets();
  const find=()=>{const a=api.get().filter(w=>w.chains.includes('solana:mainnet')&&w.features['standard:connect']);return a.find(w=>w.name=='Mobile Wallet Adapter')||a[0]};
  return{
    async connect(silent){const w=find();if(!w){if(silent)return null;throw Error('NO_WALLET')}
      const r=await w.features['standard:connect'].connect(silent?{silent:true}:undefined);return r.accounts[0]?.address||null},
    async disconnect(){await find()?.features['standard:disconnect']?.disconnect()}
  };
}

export const openAll=false;
