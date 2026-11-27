import React from 'react';
import {Composition} from 'remotion';
import {EuEtiqueta, TOTAL} from './Video';
import {Teste} from './Teste';

export const Root: React.FC = () => (
  <>
    <Composition id="EuEtiqueta" component={EuEtiqueta} durationInFrames={TOTAL} fps={30} width={1920} height={1080} defaultProps={{credits: 'Feito por: [SEU NOME / TURMA]'}} />
    <Composition id="Teste" component={Teste} durationInFrames={60} fps={30} width={1920} height={1080} />
  </>
);
