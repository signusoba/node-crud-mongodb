import chai from "chai";
import chaiHttp from "chai-http";
import mongoose from "mongoose";
import app from "../app.js";
import Blog from "../models/Blog.js";

chai.use(chaiHttp);
const should = chai.should();

const TEST_MONGO_URI = "mongodb+srv://mscllosa_db_user:12345@cluster0.qvgp6aw.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

describe("Blogs API", () => {
  before(async () => {
    try {
      await mongoose.connect(TEST_MONGO_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      console.log("Test Database connected to Atlas successfully");
    } catch (error) {
      console.error("Test Database connection error:", error);
      process.exit(1);
    }
  });

  after(async () => {
    await mongoose.connection.close();
    console.log("Test Database disconnected");
  });

  beforeEach(async () => {
    await Blog.deleteMany({});
  });

  describe("/GET blog", () => {
    it("it should GET all the blogs", async () => {
      const res = await chai.request(app).get("/api/blogs");
      res.should.have.status(200);
      res.body.data.should.be.a("array");
      res.body.data.length.should.be.eql(0);
    });
  });

  describe("/POST blog", () => {
    it("it should POST a new blog", async () => {
      const blog = {
        title: "This is the first blog",
        body: "This is a blog post",
        image: "https://placehold.co/600x400",
      };
      const res = await chai.request(app).post("/api/blogs").send(blog);
      res.should.have.status(200);
      res.body.data.should.be.a("object");
      res.body.status.should.be.eql("success");
    });
  });

  describe("/GET/:id blog", () => {
    it("it should GET a blog by the given id", async () => {
      const blog = new Blog({
        title: "This is a test blog",
        body: "This is the body.",
      });
      const savedBlog = await blog.save();
      const res = await chai.request(app).get("/api/blogs/" + savedBlog.id);
      res.should.have.status(200);
      res.body.data.should.be.a("object");
      res.body.status.should.be.eql("success");
      res.body.data.should.have.property("_id").eql(savedBlog.id);
    });
  });

  describe("/PUT/:id blog", () => {
    it("it should UPDATE a blog given the id", async () => {
      const blog = new Blog({
        title: "Old Title",
        body: "Old body content.",
      });
      const savedBlog = await blog.save();
      const res = await chai
        .request(app)
        .put("/api/blogs/" + savedBlog.id)
        .send({
          title: "The blog title was updated",
          body: "This is the new body content.",
        });
      res.should.have.status(200);
      res.body.data.should.be.a("object");
      res.body.status.should.be.eql("success");
      res.body.data.should.have.property("title").eql("The blog title was updated");
    });
  });

  describe("/DELETE/:id blog", () => {
    it("it should DELETE a blog given the id", async () => {
      const blog = new Blog({
        title: "Blog to be deleted",
        body: "This blog will be removed.",
      });
      const savedBlog = await blog.save();
      const res = await chai.request(app).delete("/api/blogs/" + savedBlog.id);
      res.should.have.status(200);
      res.body.status.should.be.eql("success");
    });
  });
});
