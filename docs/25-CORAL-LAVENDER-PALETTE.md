# 25 · Coral vivo y lavanda luminosa

Implementación autorizada por el cliente de la recomendación coral + lavanda + blanco cálido. Sustituye la propuesta 24, considerada demasiado apagada; no autoriza publicación.

## Roles

- Blanco cálido `#FFFCF8`: fondo principal y footer; cards blancas.
- Coral intenso `#C44336`: botones con texto blanco. Hover `#A8352B`.
- Coral luminoso `#FF866B`: círculo decorativo del hero, no texto pequeño.
- Lavanda `#EAE2FF`: secciones alternas, hero, iniciales y CTA editorial.
- Amarillo mantequilla `#FFE6A3`: únicamente el trazo decorativo del hero.
- Ciruela `#352B3D`: títulos y lectura principal.
- Gris ciruela `#655B6D`: lectura secundaria.
- Coral de enlace `#B43A30`: variante más oscura para texto sobre lavanda, donde el coral de botón no alcanza 4.5:1.

Se conservan estructura, componentes, contenido y logotipos originales. Los colores se centralizan en `src/design/tokens.ts`; el build regenera CSS. Se actualiza la descripción accesible de la ilustración.

Las pruebas distinguen contraste de botones con texto blanco de contraste de enlaces sobre superficies. También cubren lectura sobre coral decorativo y el detalle amarillo. Los detalles puramente decorativos no transmiten información.

Revisar build, pruebas unitarias, estilos y navegador antes de presentar. La propuesta visual sigue pendiente de aprobación; se mantienen noindex y los pendientes editoriales y legales.
