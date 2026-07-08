#!/bin/bash
# Vercel Deploy Script
# Użycie: ./vercel-deploy.sh

cd E:\source\CMS\structura-website

echo "=========================================="
echo "Struktura Budowlana - Vercel Deployment"
echo "=========================================="
echo ""

# Sprawdzenie czy plik .vercel/project.json istnieje (znacz że już jest wdrożone)
if [ -f ".vercel/project.json" ]; then
	echo "✓ Projekt już jest wdrożony na Vercel"
	echo "Wdrażanie aktualizacji..."
	vercel --prod
else
	echo "➤ Pierwszsze wdrażanie na Vercel"
	echo ""
	echo "Aby kontynuować, musisz być zalogowany na Vercel:"
	echo ""

	vercel login

	echo ""
	echo "Wdrażanie projektu..."
	vercel --prod
fi

echo ""
echo "=========================================="
echo "Wdrożenie zakończone!"
echo "=========================================="
