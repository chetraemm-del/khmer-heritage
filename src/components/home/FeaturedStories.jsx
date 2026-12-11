import stories from "../../data/stories";
import StoryCard from "../StoryCard";

function FeaturedStories() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">អត្ថបទពិសេស</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stories.map((story) => (
          <StoryCard 
            key={story.id}
            title={story.title}
            excerpt={story.excerpt}
            image={story.image}
            category={story.category}
            className="object-top"
            compact
            id={story.id}
          />
        ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedStories;
