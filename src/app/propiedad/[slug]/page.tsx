import { wasiService } from '@/services/wasi';
import { redirect } from 'next/navigation';
import PropertyView from './PropertyView'; 
import type { Metadata } from 'next';
import Script from 'next/script';
import { generateSlug } from '@/utils/textUtils';

export const dynamic = 'force-static'
export const dynamicParams = true // Changed to true to allow new properties to be found

async function getPropertyData(slug: string) {
  // const wasiService = new WasiService(); // Ya no es necesario, importamos la instancia
  const slugParts = slug?.split('-');
  const propertyId = slugParts?.[slugParts.length - 1];

  if (!propertyId || isNaN(Number(propertyId))) {
    return null;
  }

  try {
    const property = await wasiService.getPropertyById(Number(propertyId));
    return property;
  } catch (error) {
    console.error(`Failed to fetch property for slug: ${slug}`, error);
    return null;
  }
}

export default async function PropertyDetailPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const property = await getPropertyData(params.slug);

  if (!property) {
    redirect('/');
  }

  // Schema.org Structured Data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': ['RealEstateListing', 'Accommodation'],
    name: property.title,
    description: property.observations || `Propiedad en ${property.city_label}`,
    image: property.main_image?.url,
    url: `https://hospelia.co/propiedad/${params.slug}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: property.address,
      addressLocality: property.city_label,
      addressRegion: property.region_label,
      addressCountry: 'CO'
    },
    geo: property.latitude && property.longitude ? {
      '@type': 'GeoCoordinates',
      latitude: property.latitude,
      longitude: property.longitude
    } : undefined,
    numberOfRooms: property.bedrooms ? parseInt(property.bedrooms) : undefined,
    floorSize: property.area ? {
      '@type': 'QuantitativeValue',
      value: property.area,
      unitCode: 'MTK'
    } : undefined,
    price: property.rent_price || property.sale_price,
    priceCurrency: property.iso_currency || 'COP',
  };

  return (
    <>
      <Script
        id="property-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PropertyView property={property} />
    </>
  );
}

export async function generateStaticParams() {
  const builds: Array<Promise<any>> = [
    wasiService.searchProperties({ scope: 3, id_availability: 1, take: 200, order: 'desc', order_by: 'created_at' } as any),
    wasiService.searchProperties({ scope: 3, id_availability: 1, take: 200, order: 'desc', order_by: 'visits' } as any),
  ]
  const params: { slug: string }[] = []
  try {
    const results = await Promise.all(builds)
    results.forEach((res) => {
      const keys = Object.keys(res).filter(k => !isNaN(parseInt(k)))
      keys.forEach(k => {
        const p: any = res[k]
        const titleSlug = generateSlug(p?.title || '');
        const slug = `${titleSlug}-${p?.id_property}`
        params.push({ slug })
      })
    })
    // Uniques
    const seen = new Set<string>()
    return params.filter(p => { if (seen.has(p.slug)) return false; seen.add(p.slug); return true })
  } catch {
    return []
  }
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const params = await props.params;
  const slug = params.slug;
  const slugParts = slug?.split('-');
  const propertyId = slugParts?.[slugParts.length - 1];

  let canonical = `https://hospelia.co/propiedad/${slug}`;

  if (!propertyId || isNaN(Number(propertyId))) {
    return {
      title: 'Propiedad | Hospelia',
      description: 'Detalle de propiedad en Hospelia',
      alternates: { canonical },
      robots: { index: false, follow: true }
    };
  }

  const property = await wasiService.getPropertyById(Number(propertyId));
  
  if (property) {
    const titleSlug = generateSlug(property.title);
    canonical = `https://hospelia.co/propiedad/${titleSlug}-${propertyId}`;
  }

  // Create unique title by adding location or other distinguishing details
  const createUniqueTitle = (prop: any, propId: string) => {
    const baseTitle = prop?.title || 'Propiedad en Hospelia';
    const neighborhood = prop?.neighbourhood || prop?.address || '';
    const city = prop?.city_label || '';
    
    // If title already seems unique, return as is
    if (baseTitle.toLowerCase().includes(neighborhood?.toLowerCase()) || 
        baseTitle.toLowerCase().includes(city?.toLowerCase())) {
      return baseTitle;
    }
    
    // Add location to make it unique
    let uniqueTitle = baseTitle;
    
    if (neighborhood && neighborhood.length > 0) {
      uniqueTitle += ` | ${neighborhood}`;
    } else if (city && city.length > 0) {
      uniqueTitle += ` | ${city}`;
    }
    
    // Add property ID as last resort to ensure uniqueness
    if (uniqueTitle === baseTitle) {
      uniqueTitle += ` | Ref ${propId}`;
    }
    
    // Limit to 60 characters for SEO
    if (uniqueTitle.length > 60) {
      uniqueTitle = uniqueTitle.substring(0, 57) + '...';
    }
    
    return uniqueTitle;
  };
  
  const title = createUniqueTitle(property, propertyId);
  
  // Create unique meta description by combining multiple property details
  const createUniqueDescription = (prop: any, id: string) => {
    const location = prop?.city_label || 'Colombia';
    const neighborhood = prop?.neighbourhood || prop?.address || 'exclusiva zona';
    const price = prop?.rent_price || prop?.sale_price;
    const bedrooms = prop?.bedrooms;
    const bathrooms = prop?.bathrooms;
    const area = prop?.area;
    const propertyType = prop?.type_property_label || 'propiedad';
    
    let description = '';
    
    // Build unique description based on available data
    if (price && bedrooms) {
      description = `${propertyType} con ${bedrooms} ${bedrooms === '1' ? 'habitación' : 'habitaciones'} en ${neighborhood}, ${location}. `;
    } else if (bedrooms) {
      description = `${propertyType} de ${bedrooms} ${bedrooms === '1' ? 'habitación' : 'habitaciones'} ubicada en ${neighborhood}, ${location}. `;
    } else {
      description = `${propertyType} exclusiva en ${neighborhood}, ${location}. `;
    }
    
    if (area) {
      description += `Área de ${area}m². `;
    }
    
    if (bathrooms) {
      description += `${bathrooms} ${bathrooms === '1' ? 'baño' : 'baños'}. `;
    }
    
    if (price) {
      description += `Precio: ${new Intl.NumberFormat('es-CO', { style: 'currency', currency: prop?.iso_currency || 'COP' }).format(price)}. `;
    }
    
    // Add unique identifier to ensure uniqueness
    description += `Código Hospelia: ${id}. `;
    
    // Add call to action
    description += 'Reserva ahora con Hospelia, la plataforma confiable de alojamientos en Colombia.';
    
    // Limit to 160 characters for SEO
    if (description.length > 160) {
      description = description.substring(0, 157) + '...';
    }
    
    return description;
  };
  
  const description = createUniqueDescription(property, propertyId);
  const ogImage = property?.main_image?.url || '/zona-default.jpg';

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      type: 'article',
      url: canonical,
      images: ogImage ? [ogImage] : undefined,
      locale: 'es_CO'
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
    robots: { index: true, follow: true }
  };
}
