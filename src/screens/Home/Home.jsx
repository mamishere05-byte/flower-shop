import {
  EyeIcon,
  HeartIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ShoppingCartIcon,
  UserIcon,
} from "lucide-react";
import React from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../components/ui/avatar";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";

export const Home = () => {
  const navigationItems = [
    { name: "Home", href: "#", active: true },
    { name: "Shop", href: "#", active: false },
    { name: "Blog", href: "#", active: false },
    { name: "About", href: "#", active: false },
  ];

  const heroImages = [
    {
      src: "https://c.animaapp.com/mepplf8ryx3C2Z/img/rectangle-25.svg",
      className: "top-[173px] left-[704px]",
    },
    {
      src: "https://c.animaapp.com/mepplf8ryx3C2Z/img/rectangle-7.svg",
      className: "top-[173px] left-[916px]",
    },
    {
      src: "https://c.animaapp.com/mepplf8ryx3C2Z/img/rectangle-5.svg",
      className: "top-[173px] left-[1128px]",
    },
    {
      src: "https://c.animaapp.com/mepplf8ryx3C2Z/img/rectangle-3.svg",
      className: "top-[385px] left-[704px]",
    },
    {
      src: "https://c.animaapp.com/mepplf8ryx3C2Z/img/rectangle-4.svg",
      className: "top-[385px] left-[916px]",
    },
    {
      src: "https://c.animaapp.com/mepplf8ryx3C2Z/img/rectangle-26.svg",
      className: "top-[385px] left-[1128px]",
    },
  ];

  const bestSellers = [
    {
      name: "Daisy",
      price: "5$",
      image: "https://c.animaapp.com/mepplf8ryx3C2Z/img/rectangle-58-1.svg",
    },
    {
      name: "Sun flower",
      price: "5$",
      image: "https://c.animaapp.com/mepplf8ryx3C2Z/img/rectangle-58-2.svg",
    },
    {
      name: "White Rose",
      price: "5$",
      image: "https://c.animaapp.com/mepplf8ryx3C2Z/img/rectangle-58-3.svg",
    },
    {
      name: "Periwinkle",
      price: "5$",
      image: "https://c.animaapp.com/mepplf8ryx3C2Z/img/rectangle-58.svg",
    },
  ];

  const blogPosts = [
    {
      author: "Emily",
      date: "2022/22/8",
      title: "Best flowers for inside home",
      excerpt:
        "All the flowers are best for your lovly house\njust get the one you love the most 😊",
      image: "https://c.animaapp.com/mepplf8ryx3C2Z/img/rectangle-56.png",
      avatar: "https://c.animaapp.com/mepplf8ryx3C2Z/img/ellipse-7.svg",
      likes: "15",
      views: "2001",
    },
    {
      author: "Emily",
      date: "2022/22/8",
      title: "Best flowers for inside home",
      excerpt:
        "All the flowers are best for your lovly house\njust get the one you love the most",
      image: "https://c.animaapp.com/mepplf8ryx3C2Z/img/rectangle-64.png",
      avatar: "https://c.animaapp.com/mepplf8ryx3C2Z/img/ellipse-7.svg",
      likes: "15",
      views: "2001",
    },
    {
      author: "Emily",
      date: "2022/22/8",
      title: "Best flowers for inside home",
      excerpt:
        "All the flowers are best for your lovly house\njust get the one you love the most",
      image: "https://c.animaapp.com/mepplf8ryx3C2Z/img/rectangle-66.png",
      avatar: "https://c.animaapp.com/mepplf8ryx3C2Z/img/ellipse-7.svg",
      likes: "15",
      views: "2001",
    },
  ];

  const testimonials = [
    {
      name: "Atena",
      avatar: "https://c.animaapp.com/mepplf8ryx3C2Z/img/ellipse-4.svg",
      comment:
        "i'm buying flower from them every weak, always fresh flowers and beutiful😍🌻... love'em so nuch..keep going 💯💯",
      rating: 5,
    },
    {
      name: "pop Boy",
      avatar: "https://c.animaapp.com/mepplf8ryx3C2Z/img/ellipse-5.png",
      comment:
        "i get flowers from them for my baby mama, she love them so much 🔥💯",
      rating: 5,
    },
    {
      name: "Young Girl",
      avatar: "https://c.animaapp.com/mepplf8ryx3C2Z/img/ellipse-6.png",
      comment:
        "Drip too hard, don't stand too close\nYou gon' fuck around and drown off this wave",
      rating: 5,
    },
  ];

  const footerLinks = [
    { name: "Home", href: "#" },
    { name: "Shop", href: "#" },
    { name: "About", href: "#" },
    { name: "Login", href: "#" },
  ];

  return (
    <div className="bg-[#f2f2f2] min-h-screen w-full" data-model-id="2:2">
      <div className="bg-[#f2f2f2] max-w-[1440px] mx-auto relative">
        {/* Header */}
        <header className="w-full h-[100px] bg-white translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]">
          <div className="flex items-center justify-between px-[120px] py-[30px]">
            <div className="[font-family:'Roboto',Helvetica] font-normal text-[32px] tracking-[0] leading-[normal]">
              <span className="font-medium text-[#ff8f52]">Flower</span>
              <span className="font-medium text-black"> Shop</span>
            </div>

            <nav className="flex items-center gap-[69px]">
              {navigationItems.map((item, index) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`[font-family:'Roboto',Helvetica] font-normal text-xl tracking-[0] leading-[normal] transition-colors hover:text-[#ff8f52] ${
                    item.active ? "text-[#ff8f52]" : "text-black"
                  }`}
                >
                  {item.name}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-[45px]">
              <UserIcon className="w-[25px] h-[29px] text-black cursor-pointer hover:text-[#ff8f52] transition-colors" />
              <ShoppingCartIcon className="w-8 h-[29px] text-black cursor-pointer hover:text-[#ff8f52] transition-colors" />
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="relative pt-[72px] pb-[100px]">
          <div className="px-[120px]">
            <h1 className="w-[557px] [font-family:'Roboto',Helvetica] font-normal text-[#121212] text-6xl tracking-[0] leading-[normal] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
              Flowers, 🌻<br />
              what the world needs
            </h1>

            <p className="mt-[76px] [font-family:'Roboto',Helvetica] font-normal text-[#828282] text-xl tracking-[0] leading-[normal] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
              Browse between hounders of flowers
            </p>

            <Button className="mt-[70px] w-[103px] h-10 bg-[#ff8f52] rounded-[5px] hover:bg-[#e67d47] transition-colors translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms]">
              <span className="[font-family:'Roboto',Helvetica] font-normal text-white text-lg tracking-[0] leading-[normal]">
                Browse
              </span>
            </Button>
          </div>

          {/* Hero Images */}
          <div className="absolute inset-0 pointer-events-none">
            {heroImages.map((image, index) => (
              <img
                key={index}
                className={`w-48 h-48 absolute object-cover translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:${800 + index * 100}ms] ${image.className}`}
                alt="Flower"
                src={image.src}
              />
            ))}
          </div>
        </section>

        {/* Best Sellers Section */}
        <section className="px-[97px] py-[100px]">
          <div className="flex items-center justify-center mb-[71px] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:1400ms]">
            <img
              className="w-[165px] h-0.5"
              alt="Line"
              src="https://c.animaapp.com/mepplf8ryx3C2Z/img/line-1.svg"
            />
            <h2 className="mx-[19px] [font-family:'Roboto',Helvetica] font-normal text-black text-[32px] tracking-[0] leading-[normal] whitespace-nowrap">
              Best selers
            </h2>
            <img
              className="w-[165px] h-0.5"
              alt="Line"
              src="https://c.animaapp.com/mepplf8ryx3C2Z/img/line-1.svg"
            />
          </div>

          <div className="grid grid-cols-4 gap-[25px]">
            {bestSellers.map((product, index) => (
              <Card
                key={product.name}
                className={`bg-white rounded-[5px] border-0 shadow-sm hover:shadow-md transition-shadow translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:${1600 + index * 200}ms]`}
              >
                <CardContent className="p-[18px]">
                  <img
                    className="w-full h-[230px] object-cover mb-[8px]"
                    alt={product.name}
                    src={product.image}
                  />
                  <h3 className="[font-family:'Roboto',Helvetica] font-normal text-black text-[22px] tracking-[0] leading-[normal] mb-[64px]">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="[font-family:'Roboto',Helvetica] font-normal text-[#828282] text-lg tracking-[0] leading-[normal]">
                      {product.price}
                    </span>
                    <div className="flex items-center gap-2">
                      <HeartIcon className="w-[21px] h-[19px] text-gray-400 hover:text-red-500 cursor-pointer transition-colors" />
                      <Button
                        variant="ghost"
                        className="p-0 h-auto text-[#ff8f52] hover:text-[#e67d47] [font-family:'Roboto',Helvetica] font-normal text-lg"
                      >
                        Add to cart
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Latest Posts Section */}
        <section className="px-[120px] py-[100px]">
          <div className="flex items-center justify-center mb-[63px] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:2400ms]">
            <img
              className="w-[165px] h-0.5"
              alt="Line"
              src="https://c.animaapp.com/mepplf8ryx3C2Z/img/line-1.svg"
            />
            <h2 className="mx-[19px] [font-family:'Roboto',Helvetica] font-normal text-black text-[32px] tracking-[0] leading-[normal] whitespace-nowrap">
              Latest posts
            </h2>
            <img
              className="w-[165px] h-0.5"
              alt="Line"
              src="https://c.animaapp.com/mepplf8ryx3C2Z/img/line-1.svg"
            />
          </div>

          <div className="grid grid-cols-3 gap-[33px]">
            {blogPosts.map((post, index) => (
              <Card
                key={index}
                className={`bg-white rounded-[5px] border-0 shadow-sm hover:shadow-md transition-shadow translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:${2600 + index * 200}ms]`}
              >
                <CardContent className="p-0">
                  <div className="p-[10px] flex items-center gap-3 border-b">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={post.avatar} alt={post.author} />
                      <AvatarFallback>{post.author[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="[font-family:'Roboto',Helvetica] font-normal text-black text-base tracking-[0] leading-[normal]">
                        {post.author}
                      </div>
                    </div>
                    <div className="[font-family:'Roboto',Helvetica] font-normal text-[#828282] text-base tracking-[0] leading-[normal]">
                      {post.date}
                    </div>
                  </div>

                  <img
                    className="w-full h-[243px] object-cover"
                    alt="Blog post"
                    src={post.image}
                  />

                  <div className="p-[10px]">
                    <h3 className="[font-family:'Roboto',Helvetica] font-normal text-black text-xl tracking-[0] leading-[normal] mb-4">
                      {post.title}
                    </h3>
                    <p className="[font-family:'Roboto',Helvetica] font-normal text-[#828282] text-base tracking-[0] leading-[25px] mb-6 whitespace-pre-line">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <HeartIcon className="w-3.5 h-3 text-[#828282]" />
                          <span className="[font-family:'Roboto',Helvetica] font-normal text-[#828282] text-xs tracking-[0] leading-[normal]">
                            {post.likes}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <EyeIcon className="w-[15px] h-3 text-[#828282]" />
                          <span className="[font-family:'Roboto',Helvetica] font-normal text-[#828282] text-xs tracking-[0] leading-[normal]">
                            {post.views}
                          </span>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        className="p-0 h-auto text-black hover:text-[#ff8f52] [font-family:'Roboto',Helvetica] font-normal text-lg"
                      >
                        Read more
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Comments Section */}
        <section className="px-[121px] py-[100px]">
          <div className="flex items-center justify-center mb-[55px] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:3200ms]">
            <img
              className="w-[165px] h-0.5"
              alt="Line"
              src="https://c.animaapp.com/mepplf8ryx3C2Z/img/line-1.svg"
            />
            <h2 className="mx-[19px] [font-family:'Roboto',Helvetica] font-normal text-black text-[32px] tracking-[0] leading-[normal] whitespace-nowrap">
              Comments
            </h2>
            <img
              className="w-[165px] h-0.5"
              alt="Line"
              src="https://c.animaapp.com/mepplf8ryx3C2Z/img/line-1.svg"
            />
          </div>

          <div className="grid grid-cols-3 gap-[24px]">
            {testimonials.map((testimonial, index) => (
              <Card
                key={testimonial.name}
                className={`bg-white border-0 shadow-sm hover:shadow-md transition-shadow translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:${3400 + index * 200}ms]`}
              >
                <CardContent className="p-[29px]">
                  <div className="flex items-center gap-4 mb-6">
                    <Avatar className="w-[58px] h-[58px]">
                      <AvatarImage
                        src={testimonial.avatar}
                        alt={testimonial.name}
                      />
                      <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
                    </Avatar>
                    <h3 className="[font-family:'Roboto',Helvetica] font-medium text-black text-[22px] tracking-[0] leading-[normal]">
                      {testimonial.name}
                    </h3>
                  </div>

                  <p className="[font-family:'Roboto',Helvetica] font-normal text-[#828282] text-xl tracking-[0] leading-[30px] mb-8 whitespace-pre-line">
                    {testimonial.comment}
                  </p>

                  <div className="flex gap-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <img
                        key={i}
                        className="w-[18px] h-[18px]"
                        alt="Star"
                        src="https://c.animaapp.com/mepplf8ryx3C2Z/img/star-3.svg"
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="w-full h-[340px] bg-[#454444] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:4000ms]">
          <div className="px-[121px] py-[55px]">
            <div className="grid grid-cols-4 gap-[183px]">
              <div className="w-[386px]">
                <div className="[font-family:'Roboto',Helvetica] font-normal text-[32px] tracking-[0] leading-[normal] mb-[51px]">
                  <span className="font-medium text-[#ff8f52]">Flower</span>
                  <span className="font-medium text-white"> Shop</span>
                </div>
                <p className="[font-family:'Roboto',Helvetica] font-normal text-[#d9d9d9] text-lg tracking-[0] leading-[30px]">
                  Some random stuff about flower shop and some more info cuz
                  this box had to get fill
                  <br />
                  Some random stuff about flower shop and some more info cuz
                  this box had to get fill
                  <br />
                  Some random stuff about flower shop and some more info cuz
                  this box had to get fill
                </p>
              </div>

              <div>
                <h3 className="[font-family:'Roboto',Helvetica] font-normal text-white text-[22px] tracking-[0] leading-[normal] mb-[45px]">
                  Links
                </h3>
                <div className="space-y-[15px]">
                  {footerLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      className="block [font-family:'Roboto',Helvetica] font-normal text-[#d9d9d9] text-lg tracking-[0] leading-[30px] hover:text-white transition-colors"
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="[font-family:'Roboto',Helvetica] font-normal text-white text-[22px] tracking-[0] leading-[normal] mb-[45px]">
                  Links
                </h3>
                <div className="space-y-[15px]">
                  {footerLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      className="block [font-family:'Roboto',Helvetica] font-normal text-[#d9d9d9] text-lg tracking-[0] leading-[30px] hover:text-white transition-colors"
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="[font-family:'Roboto',Helvetica] font-normal text-white text-[22px] tracking-[0] leading-[normal] mb-[54px]">
                  Contact
                </h3>
                <div className="space-y-[51px]">
                  <div className="flex items-center gap-[26px]">
                    <MapPinIcon className="w-[13px] h-[18px] text-[#d9d9d9]" />
                    <span className="[font-family:'Roboto',Helvetica] font-normal text-[#d9d9d9] text-lg tracking-[0] leading-[normal]">
                      26985 Brighton Lane, Lake Forest, CA
                    </span>
                  </div>
                  <div className="flex items-center gap-[29px]">
                    <MailIcon className="w-[18px] h-[18px] text-[#d9d9d9]" />
                    <span className="[font-family:'Roboto',Helvetica] font-normal text-[#d9d9d9] text-xl tracking-[0] leading-[30px]">
                      support@Flowers.com
                    </span>
                  </div>
                  <div className="flex items-center gap-[28px]">
                    <PhoneIcon className="w-[18px] h-[18px] text-[#d9d9d9]" />
                    <span className="[font-family:'Roboto',Helvetica] font-normal text-[#d9d9d9] text-lg tracking-[0] leading-[normal]">
                      +1 236 5489
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};
