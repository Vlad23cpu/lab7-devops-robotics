# Каталог робототехнічних наборів (Лабораторна робота №7, Варіант 5)

Статичний вебзастосунок для пошуку та фільтрації робототехнічних наборів за платформою з автоматичним тестуванням, збиранням через GitHub Actions та контейнеризацією у Docker.

## Команди

```bash
npm ci
npm test
npm run build
```

## Запуск у Docker

```bash
docker build -t devops-robotics:1.0 .
docker run --rm -d --name robotics-catalog -p 127.0.0.1:8080:80 devops-robotics:1.0
```
