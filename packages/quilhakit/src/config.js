import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { caminhoSeguro } from './gravacao.js'
import { ErroDaCli } from './erro.js'

export const nomeDaConfig = 'quilhakit.json'
const campos = ['components', 'hooks', 'lib', 'css']

/** Lê o quilhakit.json e confere se todos os caminhos ficam dentro do projeto. */
export function lerConfig(raiz) {
  const arquivo = path.join(raiz, nomeDaConfig)
  if (!existsSync(arquivo)) return undefined
  let config
  try {
    config = JSON.parse(readFileSync(arquivo, 'utf8'))
  } catch (erro) {
    throw new ErroDaCli(`O ${nomeDaConfig} não é um JSON válido: ${erro.message}`)
  }
  return validarConfig(raiz, config)
}

export function validarConfig(raiz, config) {
  for (const campo of campos) {
    if (typeof config?.[campo] !== 'string' || config[campo].trim() === '') throw new ErroDaCli(`Falta o caminho "${campo}" no ${nomeDaConfig}.`)
    caminhoSeguro(raiz, config[campo], `O caminho "${campo}" do ${nomeDaConfig}`)
  }
  return Object.fromEntries(campos.map((campo) => [campo, path.posix.normalize(config[campo].replaceAll('\\', '/')).replace(/\/$/, '')]))
}
