import React from 'react'
import Image from 'next/image'
import "@/uploads/styles/blogs/blogs.css"
import MoreBlogs from './MoreBlogs'

const BlogDetailPage = () => {
    return (
        <>
            <section>
                <div className="blog-detail-banner">
                    <Image src="/assets/images/blogs/blog-detail.jpg" width={1920} height={888} alt="ico" ></Image>
                    <div className="banner-wrapper">
                        <p>25 August 2026</p>
                        <h1>Workshop- Basics for Arts and Craft</h1>
                    </div>
                </div>
            </section>

            <section>
                <div className="details-content">
                    <div className="container">
                        <p>Lorem ipsum dolor sit amet consectetur. Maecenas vel fringilla felis faucibus arcu in ultrices quam aliquam. Sed faucibus libero at tincidunt amet sed rhoncus. Pulvinar vitae viverra interdum orci mauris facilisis libero aenean amet. Viverra eu feugiat eu placerat dui auctor. Est gravida sit euismod aenean. At sit risus auctor nisi. Mi ornare faucibus at enim sed egestas. Mauris pretium enim proin nam fames. Est risus ut amet a tincidunt tincidunt ut ultricies. Velit arcu at at nullam leo sodales egestas aenean sed. Placerat sit elit aliquam lectus quis odio mattis enim. Laoreet habitant felis praesent in augue sagittis. Non in ut at elementum viverra quam duis non metus.Et egestas facilisis libero orci sed mauris massa erat. Egestas fusce bibendum dolor condimentum neque. Feugiat commodo ut erat ipsum faucibus lacus libero. Ullamcorper a odio mi volutpat id ut urna. Nulla facilisi tristique lorem tellus lectus a. Condimentum tempus leo eu at vitae purus est cras eget. Vel varius orci tempus aliquam.</p>
                        <p>Mollis nulla cursus amet aliquet. Vitae etiam amet lacus pulvinar imperdiet turpis turpis maecenas quisque. Quis sagittis quis ut cursus suspendisse. Mi ut in elementum ipsum pellentesque tincidunt auctor. In dolor non nibh sit ac. Ac morbi cras aliquam tellus libero enim turpis nulla vel. Dui scelerisque pellentesque sit fermentum. Vestibulum urna in neque hac eget nisl nisl sed pretium. Suspendisse cursus ac vel id porttitor quam. Tristique enim vivamus commodo scelerisque sit amet purus. At suspendisse euismod lectus hac justo tortor eget purus semper. Mauris id scelerisque sollicitudin interdum. Elit id pharetra malesuada cursus varius etiam diam. Turpis urna leo lacinia risus amet sit adipiscing sollicitudin.</p>
                        <h4>Lorem ipsum dolor sit amet consectetur</h4>
                        <p>A auctor malesuada sed sit justo at. Faucibus enim et blandit adipiscing dolor eu porttitor at. Tempor scelerisque laoreet tristique massa. Arcu varius scelerisque mattis sagittis arcu nisl est felis aliquam. Egestas neque orci at amet augue sed faucibus. Dui urna dui platea laoreet metus id viverra. Nibh imperdiet diam nisl laoreet et in non. Tincidunt consectetur libero ultricies aliquam. Sed ornare viverra id laoreet purus viverra facilisis tortor. Nunc cras dictumst blandit porta id elementum mauris eu. In id enim consequat volutpat bibendum cras adipiscing. Leo placerat mattis quam sodales.</p>
                        <p>Morbi cras ultrices cras odio. Sit aliquet adipiscing duis sit nec. Urna imperdiet urna at volutpat sit. Ut est purus vitae venenatis. Purus fringilla commodo proin rhoncus tempus curabitur mauris diam. Sed sit egestas faucibus enim facilisis urna at ullamcorper. In accumsan in nulla a turpis amet risus nisl egestas. Leo facilisis varius non egestas enim malesuada sed nulla. Luctus elit velit cursus tincidunt.</p>
                        <ul>
                            <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta, iure.</li>
                            <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta, iure.</li>
                            <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta, iure.</li>
                            <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta, iure.</li>
                            <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta, iure.</li>
                            <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta, iure.</li>
                            <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta, iure.</li>
                            <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta, iure.</li>
                        </ul>
                        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Corrupti quia nemo animi nulla, fugiat rem quidem deleniti esse amet mollitia vel. Recusandae ipsa totam, aspernatur est maiores quas sunt inventore esse. Exercitationem odit dicta cumque est ex et dolor ea quibusdam quas ad ullam enim provident quam, incidunt deserunt sit a tempora obcaecati natus eos neque vel? Voluptas eius delectus, maxime consectetur architecto eligendi esse, provident iste accusamus maiores cumque at numquam libero rerum, velit impedit aut debitis labore ea aperiam pariatur error minus! Perferendis iure natus ut, unde quasi animi iusto ex pariatur, deleniti quaerat suscipit, nemo earum eos?</p>
                    </div>
                </div>
            </section>
            <MoreBlogs />
        </>
    )
}

export default BlogDetailPage