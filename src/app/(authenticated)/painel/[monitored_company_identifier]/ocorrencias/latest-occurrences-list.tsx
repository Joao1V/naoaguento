'use client';

import moment from 'moment';
import Image from 'next/image';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useFilters } from '@/hooks/useFilters';
import { Paginate } from '@/lib/table-builder';
import { useLatestOccurrences } from '@/services/occurrences/queries';

export function LatestOccurrencesList(props: { companyIdentifier: string }) {
   const filters = useFilters('camera_paginate');
   const { data: cameraVerification, isLoading } = useLatestOccurrences({
      identifier: props.companyIdentifier,
   });

   if (isLoading)
      return (
         <div className="row g-5">
            {[...Array(6)].map((_) => (
               <div key={crypto.randomUUID()} className="col-12 col-md-6 col-xl-4">
                  <div className="border border-gray-500 rounded-2">
                     <div className="placeholder-glow">
                        <div
                           className="placeholder rounded-top-2 w-100"
                           style={{ height: '400px' }}
                        />
                     </div>
                     <div className="p-4">
                        <h5 className="placeholder-glow">
                           <span className="placeholder col-6"></span>
                        </h5>
                        <p className="placeholder-glow">
                           <span className="placeholder col-8"></span>
                        </p>
                        <p className="placeholder-glow mb-0 text-end">
                           <span className="placeholder col-4"></span>
                        </p>
                     </div>
                  </div>
               </div>
            ))}
         </div>
      );

   return (
      <div>
         <div className="row g-5">
            {cameraVerification?.data?.map((item, index) => {
               const images = [
                  item.camera_verification_verification_image1,
                  item.camera_verification_verification_image2,
                  item.camera_verification_verification_image3,
               ].filter(Boolean);

               return (
                  <div key={index} className="col-12 col-md-6 col-xl-4">
                     <div className="border border-gray-500 rounded-2">
                        <Swiper
                           modules={[Pagination]}
                           slidesPerView={1}
                           grabCursor
                           loop
                           className={'rounded-top-2'}
                           pagination={{ clickable: true }}
                        >
                           {images.map((image) => {
                              const uniqueId = crypto.randomUUID();
                              return (
                                 <SwiperSlide key={uniqueId}>
                                    <div
                                       onDoubleClick={() => {
                                          window.open(image, '_blank');
                                       }}
                                    >
                                       <Image
                                          src={image}
                                          alt={''}
                                          title="Clique duas vezes para abrir a imagem"
                                          className={'w-100'}
                                          width={400}
                                          height={400}
                                       />
                                    </div>
                                 </SwiperSlide>
                              );
                           })}
                        </Swiper>

                        <div className={'p-4'}>
                           <h5>{item.camera_title}</h5>
                           <p>{item.monitored_company_department_title}</p>
                           <p className={'mb-0 text-end text-gray-700'}>
                              {moment
                                 .utc(item.camera_verification_verification_at)
                                 .local()
                                 .format('DD/MM/YYYY HH:mm:ss')}
                           </p>
                        </div>
                     </div>
                  </div>
               );
            })}
         </div>
         <div className={'mt-4'}>
            <Paginate data={cameraVerification} filterKey={'camera_paginate'} />
         </div>
      </div>
   );
}
