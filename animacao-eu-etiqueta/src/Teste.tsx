import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Ze} from './Ze';
export const Teste: React.FC = () => (
  <AbsoluteFill style={{background: '#FDE6EE', flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-around', paddingBottom: 40}}>
    <Ze height={500} mood="happy" pose="wave" />
    <Ze height={500} mood="excited" pose="phone" talk={0.8} />
    <Ze height={500} mood="shock" pose="armsUp" logo="LOGOLOGO" hoodie="#FFD23F" />
    <Ze height={500} mood="sad" pose="shrug" barcode={1} gray={0.7} />
    <Ze height={500} mood="determined" pose="walk" name={1} hoodie="#2BD46A" />
  </AbsoluteFill>
);
