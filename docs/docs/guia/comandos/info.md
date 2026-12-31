---
title: info
sidebar_position: 5
---

# info

Mostra tudo sobre um componente, sem abrir a documentação: como importar, o que ele usa, cada propriedade com tipo e valor padrão, e os exemplos.

```bash
npx quilhakit@latest info button
```

```text
Botão (button)
Dispara uma ação. Use só um primário por tela.

Copiar:   npx quilhakit@latest add button
Importar: import { Button } from '@/components/ui/button'
Usa:      icon, ui-utils

ButtonProps (aceita também os atributos de <button>)
  variant: 'primary' | 'secondary' | 'ghost' | 'danger' = 'primary'
      Aparência
...
```

Dentro de um projeto que já passou pelo `init`, os exemplos saem com as importações dele.

Com `--json`, a resposta segue o formato do [catálogo](../ia/catalogo.md).
