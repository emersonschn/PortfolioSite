FROM php:8.2-apache

COPY . /var/www/html/

# Enable Apache rewrite module if needed
RUN a2enmod rewrite

EXPOSE 10000

CMD ["apache2-foreground"]
